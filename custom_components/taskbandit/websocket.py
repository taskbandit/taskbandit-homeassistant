"""The live feed the dashboard cards read (`taskbandit/subscribe`).

Entities carry counts and names; the cards need the chores, steps, approvals,
rewards and who is looking. This sends the household snapshot the coordinator
already has, again after every update, with what the logged-in user may do.
"""

from __future__ import annotations

from dataclasses import asdict
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import (
    DOMAIN,
    NOT_IN_HA,
    SCOPE_APPROVALS,
    SCOPE_CHORES,
    SCOPE_REWARDS,
    SCOPE_ROUTINES,
    SIGNAL_UNLOADED,
)
from .coordinator import TaskBanditConfigEntry
from .members import member_map
from .permissions import viewer_for


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    """Register the command."""
    websocket_api.async_register_command(hass, ws_subscribe)


def _loaded_entries(hass: HomeAssistant) -> list[TaskBanditConfigEntry]:
    return [
        entry
        for entry in hass.config_entries.async_entries(DOMAIN)
        if entry.state is ConfigEntryState.LOADED
    ]


def snapshot(
    hass: HomeAssistant, entry: TaskBanditConfigEntry, user_id: str | None
) -> dict[str, Any]:
    """What a card shows to one Home Assistant user."""
    coordinator = entry.runtime_data.coordinator
    state = coordinator.data
    viewer = viewer_for(hass, entry, user_id)
    return {
        "entry_id": entry.entry_id,
        "available": coordinator.last_update_success,
        "viewer": {
            "member_id": viewer.member_id,
            "role": viewer.role,
            "can_complete": state.may(SCOPE_CHORES),
            "can_run": state.may(SCOPE_ROUTINES),
            "can_approve": viewer.adult and state.may(SCOPE_APPROVALS),
            "can_redeem": state.rewards is not None and state.may(SCOPE_REWARDS),
            "token_can_approve": state.may(SCOPE_APPROVALS),
        },
        # Member id → person entity, for pictures.
        "people": {
            member: person
            for member, person in member_map(dict(entry.options)).items()
            if person != NOT_IN_HA
        },
        "state": asdict(state),
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): "taskbandit/subscribe",
        vol.Optional("config_entry_id"): str,
    }
)
@callback
def ws_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the snapshot now and after every update."""
    entries = _loaded_entries(hass)
    wanted = msg.get("config_entry_id")
    if wanted:
        entries = [entry for entry in entries if entry.entry_id == wanted]
    if not entries:
        connection.send_error(msg["id"], "not_found", "TaskBandit is not set up")
        return
    if len(entries) > 1:
        connection.send_error(
            msg["id"], "choose_household", "Choose a household in the card's settings"
        )
        return
    entry = entries[0]
    user_id = connection.user.id

    @callback
    def _forward() -> None:
        connection.send_message(
            websocket_api.event_message(msg["id"], snapshot(hass, entry, user_id))
        )

    @callback
    def _unloaded() -> None:
        connection.send_message(websocket_api.event_message(msg["id"], {"unloaded": True}))

    removers = [
        entry.runtime_data.coordinator.async_add_listener(_forward),
        async_dispatcher_connect(hass, SIGNAL_UNLOADED.format(entry.entry_id), _unloaded),
    ]

    @callback
    def _unsubscribe() -> None:
        for remove in removers:
            remove()

    connection.subscriptions[msg["id"]] = _unsubscribe
    connection.send_result(msg["id"])
    _forward()
