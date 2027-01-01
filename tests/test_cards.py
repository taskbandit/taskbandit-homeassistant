"""The dashboard cards' feed, actions, permissions and photos."""

from __future__ import annotations

from typing import Any

import pytest

from homeassistant.auth.models import User
from homeassistant.const import CONF_TOKEN
from homeassistant.core import Context, HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError

from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.taskbandit.const import DOMAIN
from custom_components.taskbandit.models import parse_state

from .conftest import API, BEA, HOUSEHOLD_ID, TOM, calls_to, setup_entry

CHORE_ID = "11111111-1111-4111-8111-111111111111"
PHOTO_ID = "22222222-2222-4222-8222-222222222222"
REWARD_ID = "33333333-3333-4333-8333-333333333333"
REQUEST_ID = "44444444-4444-4444-8444-444444444444"


def cards_state(state: dict[str, Any]) -> dict[str, Any]:
    """The snapshot of a server that supports the cards."""
    state.update(
        {
            "scopes": ["read", "chores", "routines", "approvals", "rewards"],
            "webUrl": "https://app.example.com",
            "approvals": [
                {
                    "id": CHORE_ID,
                    "title": "Tidy your room",
                    "assigneeId": BEA,
                    "submittedAt": "2026-11-25T14:00:00.000Z",
                    "points": 8,
                    "stepsDone": 2,
                    "stepsTotal": 2,
                    "photos": [PHOTO_ID],
                }
            ],
            "rewards": {
                "requiresApproval": True,
                "items": [
                    {
                        "id": REWARD_ID,
                        "title": "Film night",
                        "cost": 100,
                        "daily": True,
                        "bookings": [{"memberId": BEA, "date": "2026-11-28"}],
                    }
                ],
                "requests": [
                    {"id": REQUEST_ID, "title": "Ice cream", "memberId": BEA, "points": 50}
                ],
            },
        }
    )
    state["household"]["leaderboardReset"] = "weekly"
    state["members"][0].update(
        {"leaderboardPoints": 75, "awaitingApproval": 1, "simpleView": True}
    )
    state["chores"][0]["steps"] = [{"id": "s-1", "title": "Top rack"}]
    return state


def _person(hass: HomeAssistant, name: str, user: User) -> None:
    hass.states.async_set(
        f"person.{name}", "home", {"friendly_name": name.title(), "user_id": user.id}
    )


@pytest.fixture
def mapped_entry() -> MockConfigEntry:
    """A config entry where Bea and Tom are Home Assistant people."""
    return MockConfigEntry(
        domain=DOMAIN,
        title="Home",
        unique_id=HOUSEHOLD_ID,
        version=3,
        data={"url": "https://tb.example.com", CONF_TOKEN: "tbha_test_token", "hosted": True},
        options={
            "member_map": {BEA: "person.bea", TOM: "person.tom"},
            "known_persons": ["person.bea", "person.tom"],
        },
    )


@pytest.fixture
async def users(hass: HomeAssistant) -> dict[str, User]:
    """A parent's login, a child's login and a shared screen's login."""
    result = {
        name: await hass.auth.async_create_user(name, group_ids=["system-users"])
        for name in ("tom", "bea", "tablet")
    }
    _person(hass, "tom", result["tom"])
    _person(hass, "bea", result["bea"])
    return result


async def _setup(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    aioclient_mock: AiohttpClientMocker,
    state: dict[str, Any],
) -> None:
    """Set up an entry with mapped people, whose presence is reported at once."""
    aioclient_mock.put(f"{API}/presence", json={})
    await setup_entry(hass, entry, aioclient_mock, state)


async def _call(
    hass: HomeAssistant, service: str, data: dict[str, Any], user: User | None = None
) -> dict[str, Any]:
    return await hass.services.async_call(
        DOMAIN,
        service,
        data,
        blocking=True,
        return_response=True,
        context=Context(user_id=user.id if user else None),
    )


def _body(aioclient_mock: AiohttpClientMocker, path: str) -> Any:
    calls = calls_to(aioclient_mock, "POST", path)
    assert len(calls) == 1
    return calls[0][2]


def test_parse_card_fields(state_payload) -> None:
    """The new fields are read."""
    state = parse_state(cards_state(state_payload))
    assert state.members[BEA].leaderboard_points == 75
    assert state.members[BEA].simple_view
    assert state.chores[0].steps[0].title == "Top rack"
    assert state.approvals[0].photos == (PHOTO_ID,)
    assert state.rewards.items[0].bookings[0].date == "2026-11-28"
    assert state.rewards.requests[0].member_id == BEA
    assert state.web_url == "https://app.example.com"
    assert state.leaderboard_reset == "weekly"
    assert state.may("approvals") and not state.may("presence")


def test_parse_older_server(state_payload) -> None:
    """A server without the card fields still parses; scopes are unknown."""
    state = parse_state(state_payload)
    assert state.scopes is None
    assert state.may("approvals")
    assert state.members[BEA].leaderboard_points is None
    assert state.approvals == []
    assert state.rewards is None


def test_parse_rejects_odd_web_url(state_payload) -> None:
    """Only http and https links are kept."""
    state_payload["webUrl"] = "javascript:alert(1)"
    assert parse_state(state_payload).web_url is None


async def test_parent_approves(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    users,
    state_payload,
) -> None:
    """A parent's login approves as that parent."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    aioclient_mock.post(f"{API}/chores/{CHORE_ID}/approve", json={"outcome": "approved"})
    result = await _call(hass, "approve_chore", {"chore_id": CHORE_ID}, users["tom"])
    assert result == {"outcome": "approved"}
    assert _body(aioclient_mock, f"/chores/{CHORE_ID}/approve") == {"memberId": TOM}


@pytest.mark.parametrize(
    ("who", "data"),
    [
        # A child can't approve, not even by naming a parent.
        ("bea", {}),
        ("bea", {"member_id": TOM}),
        # Neither can a shared screen.
        ("tablet", {}),
        ("tablet", {"member_id": TOM}),
        # A parent can't approve in somebody else's name.
        ("tom", {"member_id": BEA}),
        # An automation has to say which adult.
        (None, {}),
        (None, {"member_id": BEA}),
    ],
)
async def test_approval_refused(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    users,
    state_payload,
    who: str | None,
    data: dict[str, str],
) -> None:
    """Only a mapped parent or admin approves, and nothing is sent otherwise."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    for service, extra in (
        ("approve_chore", {"chore_id": CHORE_ID}),
        ("send_back_chore", {"chore_id": CHORE_ID}),
        ("resolve_reward_request", {"request_id": REQUEST_ID, "approved": True}),
    ):
        with pytest.raises(ServiceValidationError):
            await _call(hass, service, {**extra, **data}, users[who] if who else None)
    assert not [call for call in aioclient_mock.mock_calls if call[0].upper() == "POST"]


async def test_automation_approves_as_named_adult(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    state_payload,
) -> None:
    """A call without a user names the adult."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    aioclient_mock.post(f"{API}/chores/{CHORE_ID}/reject", json={"outcome": "sent_back"})
    aioclient_mock.post(
        f"{API}/redemptions/{REQUEST_ID}/resolve", json={"outcome": "declined"}
    )
    await _call(
        hass, "send_back_chore", {"chore_id": CHORE_ID, "member_id": TOM, "note": "Floor"}
    )
    await _call(
        hass,
        "resolve_reward_request",
        {"request_id": REQUEST_ID, "approved": False, "member_id": TOM},
    )
    assert _body(aioclient_mock, f"/chores/{CHORE_ID}/reject") == {
        "memberId": TOM,
        "note": "Floor",
    }
    assert _body(aioclient_mock, f"/redemptions/{REQUEST_ID}/resolve") == {
        "memberId": TOM,
        "approved": False,
    }


@pytest.mark.parametrize(
    ("who", "member"),
    [("bea", None), ("bea", BEA), ("tablet", BEA), ("tom", BEA), (None, BEA)],
)
async def test_redeem(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    users,
    state_payload,
    who: str | None,
    member: str | None,
) -> None:
    """A child spends their own points; a shared screen or parent names the child."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    aioclient_mock.post(f"{API}/rewards/{REWARD_ID}/redeem", json={"outcome": "requested"})
    data = {"reward_id": REWARD_ID, "date": "2026-11-29"}
    if member:
        data["member_id"] = member
    result = await _call(hass, "redeem_reward", data, users[who] if who else None)
    assert result == {"outcome": "requested"}
    assert _body(aioclient_mock, f"/rewards/{REWARD_ID}/redeem") == {
        "memberId": BEA,
        "date": "2026-11-29",
    }


@pytest.mark.parametrize(
    ("who", "member"),
    [("bea", TOM), ("tablet", None), ("tablet", TOM), ("tom", None)],
)
async def test_redeem_refused(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    users,
    state_payload,
    who: str,
    member: str | None,
) -> None:
    """Nobody spends another child's login's points, and only a child's points are spent."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    data = {"reward_id": REWARD_ID}
    if member:
        data["member_id"] = member
    with pytest.raises(ServiceValidationError):
        await _call(hass, "redeem_reward", data, users[who])
    assert not [call for call in aioclient_mock.mock_calls if call[0].upper() == "POST"]


@pytest.mark.parametrize("service", ["complete_chore", "start_chore", "assign_chore"])
async def test_child_cannot_act_as_another_member(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    users,
    state_payload,
    service: str,
) -> None:
    """A child's login can't put another member's name on anything."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    with pytest.raises(ServiceValidationError):
        await _call(hass, service, {"chore_id": "c-dish", "member_id": TOM}, users["bea"])
    assert not [call for call in aioclient_mock.mock_calls if call[0].upper() == "POST"]


async def test_complete_sends_steps(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    users,
    state_payload,
) -> None:
    """Ticked steps go with the completion."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    aioclient_mock.post(f"{API}/chores/c-dish/complete", json={"outcome": "submitted"})
    await _call(
        hass, "complete_chore", {"chore_id": "c-dish", "completed_step_ids": ["s-1"]}, users["bea"]
    )
    assert _body(aioclient_mock, "/chores/c-dish/complete") == {
        "memberId": BEA,
        "completedChecklistItemIds": ["s-1"],
    }


@pytest.mark.parametrize(
    ("service", "data"),
    [
        # Each of these would reach another endpoint if it went into the URL as is.
        ("complete_chore", {"chore_id": f"{CHORE_ID}/approve?"}),
        ("start_chore", {"chore_id": "../redemptions/x/resolve#"}),
        ("assign_chore", {"chore_id": "a/b", "member_id": TOM}),
        ("run_routine", {"routine_id": "../chores/x"}),
    ],
)
async def test_ids_cannot_change_the_endpoint(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    users,
    state_payload,
    service: str,
    data: dict[str, str],
) -> None:
    """An id that isn't a plain id is refused before anything is sent."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    # A parent, so the id check is what refuses (a child may not name another member).
    with pytest.raises(HomeAssistantError, match="Not a TaskBandit id"):
        await _call(hass, service, data, users["tom"])
    assert not [call for call in aioclient_mock.mock_calls if call[0].upper() == "POST"]


async def test_subscribe(
    hass: HomeAssistant,
    hass_ws_client,
    hass_admin_user: User,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    state_payload,
) -> None:
    """The feed sends the household and who is looking, then every update."""
    _person(hass, "tom", hass_admin_user)
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "taskbandit/subscribe"})
    assert (await client.receive_json())["success"]
    event = (await client.receive_json())["event"]
    assert event["entry_id"] == mapped_entry.entry_id
    assert event["available"]
    assert event["viewer"] == {
        "member_id": TOM,
        "role": "parent",
        "can_complete": True,
        "can_run": True,
        "can_approve": True,
        "can_redeem": True,
        "token_can_approve": True,
    }
    assert event["people"] == {BEA: "person.bea", TOM: "person.tom"}
    assert event["state"]["members"][BEA]["leaderboard_points"] == 75
    assert event["state"]["approvals"][0]["title"] == "Tidy your room"
    # The token never leaves the server.
    assert "tbha_" not in str(event)

    await mapped_entry.runtime_data.coordinator.async_refresh()
    assert (await client.receive_json())["event"]["entry_id"] == mapped_entry.entry_id

    assert await hass.config_entries.async_unload(mapped_entry.entry_id)
    assert (await client.receive_json())["event"] == {"unloaded": True}


async def test_subscribe_without_household(
    hass: HomeAssistant,
    hass_ws_client,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    state_payload,
) -> None:
    """An unknown entry id is reported."""
    await _setup(hass, mapped_entry, aioclient_mock, state_payload)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "taskbandit/subscribe", "config_entry_id": "nope"}
    )
    response = await client.receive_json()
    assert response["error"]["code"] == "not_found"


async def test_cards_are_served(
    hass: HomeAssistant,
    hass_client,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    state_payload,
) -> None:
    """The built cards are part of the integration."""
    await _setup(hass, mapped_entry, aioclient_mock, state_payload)
    client = await hass_client()
    response = await client.get("/taskbandit_frontend/taskbandit-cards.js")
    assert response.status == 200
    assert "taskbandit-today-card" in await response.text()
    assert (await client.get("/taskbandit_frontend/mascot-thinking.png")).status == 200


@pytest.mark.parametrize(
    ("person", "photo", "content_type", "status"),
    [
        ("tom", PHOTO_ID, "image/jpeg", 200),
        ("bea", PHOTO_ID, "image/jpeg", 403),
        (None, PHOTO_ID, "image/jpeg", 403),
        ("tom", "55555555-5555-4555-8555-555555555555", "image/jpeg", 404),
        ("tom", PHOTO_ID, "image/svg+xml", 404),
        ("tom", PHOTO_ID, "text/html", 404),
    ],
)
async def test_proof_photo(
    hass: HomeAssistant,
    hass_client,
    hass_admin_user: User,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    state_payload,
    person: str | None,
    photo: str,
    content_type: str,
    status: int,
) -> None:
    """Only a mapped adult sees a photo, only one waiting for approval, only an image."""
    if person:
        _person(hass, person, hass_admin_user)
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    aioclient_mock.get(
        f"{API}/chores/{CHORE_ID}/photos/{PHOTO_ID}?memberId={TOM}",
        content=b"picture",
        headers={"Content-Type": content_type},
    )
    client = await hass_client()
    response = await client.get(
        f"/api/taskbandit/{mapped_entry.entry_id}/photos/{CHORE_ID}/{photo}"
    )
    assert response.status == status
    if status == 200:
        assert await response.read() == b"picture"
        assert response.headers["X-Content-Type-Options"] == "nosniff"


async def test_proof_photo_needs_login(
    hass: HomeAssistant,
    hass_client_no_auth,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    state_payload,
) -> None:
    """Without a Home Assistant login there is no photo."""
    await _setup(hass, mapped_entry, aioclient_mock, cards_state(state_payload))
    client = await hass_client_no_auth()
    response = await client.get(
        f"/api/taskbandit/{mapped_entry.entry_id}/photos/{CHORE_ID}/{PHOTO_ID}"
    )
    assert response.status == 401


@pytest.mark.parametrize(
    ("household_id", "reason", "token"),
    [
        (HOUSEHOLD_ID, "reconfigure_successful", "tbha_new"),
        ("hh-other", "wrong_household", "tbha_test_token"),
    ],
)
async def test_reconfigure_swaps_the_token(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mapped_entry: MockConfigEntry,
    state_payload,
    household_id: str,
    reason: str,
    token: str,
) -> None:
    """A token with more permissions replaces the old one, for the same household only."""
    await _setup(hass, mapped_entry, aioclient_mock, state_payload)
    aioclient_mock.clear_requests()
    state_payload["household"]["id"] = household_id
    aioclient_mock.get(f"{API}/state", json=state_payload)

    result = await mapped_entry.start_reconfigure_flow(hass)
    assert result["step_id"] == "reconfigure"
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_TOKEN: " tbha_new "}
    )
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == reason
    assert mapped_entry.data[CONF_TOKEN] == token
