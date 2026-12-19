"""Serves the dashboard cards, and the proof photos a parent looks at before approving."""

from __future__ import annotations

import hashlib
from http import HTTPStatus
from pathlib import Path

from aiohttp import web

from homeassistant.components.http import HomeAssistantView, StaticPathConfig
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant

from .api import TaskBanditError
from .const import CARDS_FILE, DOMAIN, FRONTEND_URL, LOGGER
from .permissions import viewer_for

FOLDER = Path(__file__).parent / "frontend"


def _fingerprint(path: Path) -> str | None:
    """A short hash of the cards file, so browsers fetch a new version after an update."""
    try:
        return hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    except OSError:
        return None


async def async_register_frontend(hass: HomeAssistant) -> None:
    """Make the cards available on every dashboard, without adding a resource by hand."""
    hass.http.register_view(TaskBanditPhotoView())
    await hass.http.async_register_static_paths(
        [StaticPathConfig(FRONTEND_URL, str(FOLDER), True)]
    )
    version = await hass.async_add_executor_job(_fingerprint, FOLDER / CARDS_FILE)
    if version is None:
        LOGGER.error("The TaskBandit dashboard cards are missing from this installation")
    elif "frontend" in hass.config.components:
        from homeassistant.components.frontend import add_extra_js_url  # noqa: PLC0415

        add_extra_js_url(hass, f"{FRONTEND_URL}/{CARDS_FILE}?v={version}")


class TaskBanditPhotoView(HomeAssistantView):
    """A proof photo of a chore waiting for approval, for a signed-in parent or admin."""

    url = "/api/taskbandit/{entry_id}/photos/{chore_id}/{photo_id}"
    name = "api:taskbandit:photos"

    async def get(
        self, request: web.Request, entry_id: str, chore_id: str, photo_id: str
    ) -> web.Response:
        """Fetch the photo from TaskBandit with the household token."""
        hass: HomeAssistant = request.app["hass"]
        entry = hass.config_entries.async_get_entry(entry_id)
        if entry is None or entry.domain != DOMAIN or entry.state is not ConfigEntryState.LOADED:
            return web.Response(status=HTTPStatus.NOT_FOUND)
        viewer = viewer_for(hass, entry, request["hass_user"].id)
        if not viewer.adult:
            return web.Response(status=HTTPStatus.FORBIDDEN)
        # Only photos the snapshot lists, so the path never carries anything else.
        approvals = entry.runtime_data.coordinator.data.approvals
        if not any(item.id == chore_id and photo_id in item.photos for item in approvals):
            return web.Response(status=HTTPStatus.NOT_FOUND)
        try:
            body, content_type = await entry.runtime_data.client.get_photo(
                chore_id, photo_id, viewer.member_id
            )
        except TaskBanditError as err:
            LOGGER.debug("Could not fetch a proof photo: %s", err)
            return web.Response(status=HTTPStatus.BAD_GATEWAY)
        content_type = content_type.split(";")[0].strip().lower()
        if not content_type.startswith("image/") or "svg" in content_type:
            return web.Response(status=HTTPStatus.NOT_FOUND)
        return web.Response(
            body=body,
            content_type=content_type,
            headers={
                "Cache-Control": "private, max-age=300",
                "X-Content-Type-Options": "nosniff",
            },
        )
