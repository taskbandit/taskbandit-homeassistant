"""Services for TaskBandit."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv

from .members import member_for_context
from .const import (
    ATTR_APPROVED,
    ATTR_CHORE_ID,
    ATTR_CONFIG_ENTRY_ID,
    ATTR_DATE,
    ATTR_MEMBER_ID,
    ATTR_NOTE,
    ATTR_REQUEST_ID,
    ATTR_REWARD_ID,
    ATTR_ROUTINE_ID,
    ATTR_STEP_IDS,
    DOMAIN,
    SCOPE_APPROVALS,
    SCOPE_CHORES,
    SCOPE_REWARDS,
    SERVICE_APPROVE_CHORE,
    SERVICE_ASSIGN_CHORE,
    SERVICE_COMPLETE_CHORE,
    SERVICE_REDEEM_REWARD,
    SERVICE_RESOLVE_REWARD_REQUEST,
    SERVICE_RUN_ROUTINE,
    SERVICE_SEND_BACK_CHORE,
    SERVICE_START_CHORE,
)
from .coordinator import TaskBanditConfigEntry, async_call_api
from .permissions import acting_adult, allowed_member, redeeming_child

_ENTRY = {vol.Optional(ATTR_CONFIG_ENTRY_ID): cv.string}
CHORE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_CHORE_ID): cv.string,
        vol.Optional(ATTR_MEMBER_ID): cv.string,
        **_ENTRY,
    }
)
COMPLETE_SCHEMA = CHORE_SCHEMA.extend({vol.Optional(ATTR_STEP_IDS): [cv.string]})
_NOTE = {vol.Optional(ATTR_NOTE): vol.All(cv.string, vol.Length(max=500))}
REVIEW_SCHEMA = CHORE_SCHEMA.extend(_NOTE)
REDEEM_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_REWARD_ID): cv.string,
        vol.Optional(ATTR_MEMBER_ID): cv.string,
        vol.Optional(ATTR_DATE): cv.date,
        **_ENTRY,
    }
)
RESOLVE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_REQUEST_ID): cv.string,
        vol.Required(ATTR_APPROVED): cv.boolean,
        vol.Optional(ATTR_MEMBER_ID): cv.string,
        **_NOTE,
        **_ENTRY,
    }
)
ASSIGN_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_CHORE_ID): cv.string,
        vol.Required(ATTR_MEMBER_ID): cv.string,
        **_ENTRY,
    }
)
ROUTINE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ROUTINE_ID): cv.string,
        vol.Optional(ATTR_MEMBER_ID): cv.string,
        **_ENTRY,
    }
)


def _get_entry(hass: HomeAssistant, call: ServiceCall) -> TaskBanditConfigEntry:
    """Find the config entry a service call is for."""
    entry_id = call.data.get(ATTR_CONFIG_ENTRY_ID)
    if entry_id:
        entry = hass.config_entries.async_get_entry(entry_id)
        if entry is None or entry.domain != DOMAIN:
            raise ServiceValidationError(f"No TaskBandit entry with id {entry_id}")
        if entry.state is not ConfigEntryState.LOADED:
            raise ServiceValidationError(f"TaskBandit entry {entry.title} is not loaded")
        return entry
    entries = [
        entry
        for entry in hass.config_entries.async_entries(DOMAIN)
        if entry.state is ConfigEntryState.LOADED
    ]
    if not entries:
        raise ServiceValidationError("No TaskBandit household is set up")
    if len(entries) > 1:
        raise ServiceValidationError(
            "Several TaskBandit households are set up; pass config_entry_id"
        )
    return entries[0]


def _doer(hass: HomeAssistant, entry: TaskBanditConfigEntry, call: ServiceCall) -> str | None:
    """Who did it: an explicit member_id, else the member of the HA user who called."""
    return allowed_member(
        hass, entry, call.context.user_id, call.data.get(ATTR_MEMBER_ID)
    ) or member_for_context(hass, dict(entry.options), call.context)


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register the TaskBandit services."""

    async def _complete(call: ServiceCall) -> ServiceResponse:
        entry = _get_entry(hass, call)
        outcome = await async_call_api(
            hass,
            entry,
            SCOPE_CHORES,
            entry.runtime_data.client.complete_chore(
                call.data[ATTR_CHORE_ID],
                _doer(hass, entry, call),
                call.data.get(ATTR_STEP_IDS),
            ),
        )
        await entry.runtime_data.coordinator.async_request_refresh()
        return {"outcome": outcome}

    async def _start(call: ServiceCall) -> ServiceResponse:
        entry = _get_entry(hass, call)
        outcome = await async_call_api(
            hass,
            entry,
            SCOPE_CHORES,
            entry.runtime_data.client.start_chore(
                call.data[ATTR_CHORE_ID], _doer(hass, entry, call)
            ),
        )
        await entry.runtime_data.coordinator.async_request_refresh()
        return {"outcome": outcome}

    async def _assign(call: ServiceCall) -> ServiceResponse:
        entry = _get_entry(hass, call)
        outcome = await async_call_api(
            hass,
            entry,
            SCOPE_CHORES,
            entry.runtime_data.client.assign_chore(
                call.data[ATTR_CHORE_ID],
                allowed_member(hass, entry, call.context.user_id, call.data[ATTR_MEMBER_ID]),
            ),
        )
        await entry.runtime_data.coordinator.async_request_refresh()
        return {"outcome": outcome}

    async def _run(call: ServiceCall) -> ServiceResponse:
        from .button import async_run_routine  # noqa: PLC0415

        entry = _get_entry(hass, call)
        return await async_run_routine(
            hass, entry, call.data[ATTR_ROUTINE_ID], _doer(hass, entry, call)
        )

    async def _act(entry: TaskBanditConfigEntry, scope: str, action) -> ServiceResponse:
        outcome = await async_call_api(hass, entry, scope, action)
        await entry.runtime_data.coordinator.async_request_refresh()
        return {"outcome": outcome}

    async def _review(call: ServiceCall, approve: bool) -> ServiceResponse:
        entry = _get_entry(hass, call)
        adult = acting_adult(hass, entry, call.context.user_id, call.data.get(ATTR_MEMBER_ID))
        return await _act(
            entry,
            SCOPE_APPROVALS,
            entry.runtime_data.client.review_chore(
                call.data[ATTR_CHORE_ID], approve, adult, call.data.get(ATTR_NOTE)
            ),
        )

    async def _approve(call: ServiceCall) -> ServiceResponse:
        return await _review(call, True)

    async def _send_back(call: ServiceCall) -> ServiceResponse:
        return await _review(call, False)

    async def _resolve_request(call: ServiceCall) -> ServiceResponse:
        entry = _get_entry(hass, call)
        adult = acting_adult(hass, entry, call.context.user_id, call.data.get(ATTR_MEMBER_ID))
        return await _act(
            entry,
            SCOPE_APPROVALS,
            entry.runtime_data.client.resolve_reward_request(
                call.data[ATTR_REQUEST_ID],
                call.data[ATTR_APPROVED],
                adult,
                call.data.get(ATTR_NOTE),
            ),
        )

    async def _redeem(call: ServiceCall) -> ServiceResponse:
        entry = _get_entry(hass, call)
        child = redeeming_child(hass, entry, call.context.user_id, call.data.get(ATTR_MEMBER_ID))
        date = call.data.get(ATTR_DATE)
        return await _act(
            entry,
            SCOPE_REWARDS,
            entry.runtime_data.client.redeem_reward(
                call.data[ATTR_REWARD_ID], child, date.isoformat() if date else None
            ),
        )

    for name, handler, schema in (
        (SERVICE_COMPLETE_CHORE, _complete, COMPLETE_SCHEMA),
        (SERVICE_APPROVE_CHORE, _approve, REVIEW_SCHEMA),
        (SERVICE_SEND_BACK_CHORE, _send_back, REVIEW_SCHEMA),
        (SERVICE_RESOLVE_REWARD_REQUEST, _resolve_request, RESOLVE_SCHEMA),
        (SERVICE_REDEEM_REWARD, _redeem, REDEEM_SCHEMA),
        (SERVICE_START_CHORE, _start, CHORE_SCHEMA),
        (SERVICE_ASSIGN_CHORE, _assign, ASSIGN_SCHEMA),
        (SERVICE_RUN_ROUTINE, _run, ROUTINE_SCHEMA),
    ):
        hass.services.async_register(
            DOMAIN, name, handler, schema=schema, supports_response=SupportsResponse.OPTIONAL
        )
