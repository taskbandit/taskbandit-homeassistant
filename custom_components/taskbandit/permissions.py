"""Who may do what from a dashboard.

The TaskBandit token belongs to the household, so TaskBandit trusts Home Assistant
to say which member acted. For approvals and rewards that name comes from the
logged-in Home Assistant user (through the member ↔ person mapping), never from
whatever a card or a caller sends.

- Approving needs a Home Assistant user matched to a parent or admin. A shared
  screen matched to nobody can't approve, so a child can't approve their own chore
  there.
- A child's login spends only its own points. A parent's login, and a shared
  screen, name the child.
- A child's login can't tick off, start, assign or run anything in another
  member's name.
- A call without a user (an automation, which only an administrator can write)
  names the member itself.
"""

from __future__ import annotations

from dataclasses import dataclass

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError

from .const import DOMAIN
from .coordinator import TaskBanditConfigEntry
from .members import member_for_user

ADULT_ROLES = ("admin", "parent")
CHILD_ROLE = "child"


@dataclass(frozen=True, slots=True)
class Viewer:
    """The TaskBandit member behind a Home Assistant user, if any."""

    member_id: str | None = None
    role: str | None = None

    @property
    def adult(self) -> bool:
        """A parent or admin."""
        return self.role in ADULT_ROLES

    @property
    def child(self) -> bool:
        """A child."""
        return self.role == CHILD_ROLE


def viewer_for(
    hass: HomeAssistant, entry: TaskBanditConfigEntry, user_id: str | None
) -> Viewer:
    """Who a Home Assistant user is in this household."""
    member_id = member_for_user(hass, dict(entry.options), user_id)
    member = entry.runtime_data.coordinator.data.members.get(member_id or "")
    return Viewer(member.id, member.role) if member else Viewer()


def _refuse(key: str) -> ServiceValidationError:
    return ServiceValidationError(translation_domain=DOMAIN, translation_key=key)


def acting_adult(
    hass: HomeAssistant,
    entry: TaskBanditConfigEntry,
    user_id: str | None,
    requested: str | None,
) -> str:
    """The parent or admin an approval is made as."""
    if user_id is None:
        if not requested:
            raise _refuse("name_an_adult")
        member_id = requested
    else:
        viewer = viewer_for(hass, entry, user_id)
        if not viewer.adult or (requested and requested != viewer.member_id):
            raise _refuse("adult_login_needed")
        member_id = viewer.member_id
    member = entry.runtime_data.coordinator.data.members.get(member_id or "")
    if member is None or member.role not in ADULT_ROLES:
        raise _refuse("adult_login_needed")
    return member.id


def allowed_member(
    hass: HomeAssistant,
    entry: TaskBanditConfigEntry,
    user_id: str | None,
    requested: str | None,
) -> str | None:
    """A member named in a call: a child's login may only name its own."""
    viewer = viewer_for(hass, entry, user_id)
    if requested and viewer.child and requested != viewer.member_id:
        raise _refuse("own_name_only")
    return requested


def redeeming_child(
    hass: HomeAssistant,
    entry: TaskBanditConfigEntry,
    user_id: str | None,
    requested: str | None,
) -> str:
    """The child whose points a redemption spends."""
    member_id = requested
    viewer = viewer_for(hass, entry, user_id)
    if viewer.child:
        if requested and requested != viewer.member_id:
            raise _refuse("own_points_only")
        member_id = viewer.member_id
    member = entry.runtime_data.coordinator.data.members.get(member_id or "")
    if member is None or member.role != CHILD_ROLE:
        raise _refuse("name_a_child")
    return member.id
