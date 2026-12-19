/** Pure rules the cards share. They follow how the TaskBandit apps order and count things. */
import type { Chore, HouseholdState, Member, Reward, Snapshot } from './types';

const startedOrOverdueRank = (chore: Chore) =>
  chore.state === 'in_progress'
    ? 0
    : chore.overdue || chore.state === 'overdue'
      ? 1
      : chore.state === 'needs_fixes'
        ? 3
        : 2;

const dueTime = (chore: Chore) =>
  chore.due_at ? new Date(chore.due_at).getTime() : Number.MAX_SAFE_INTEGER;

/**
 * The order Simple view works through: one already started, then overdue ones,
 * then today's by due time, then ones sent back for fixes.
 */
export function choreQueue(chores: Chore[], memberId: string): Chore[] {
  return chores
    .filter((chore) => chore.assignee_id === memberId)
    .sort((a, b) => startedOrOverdueRank(a) - startedOrOverdueRank(b) || dueTime(a) - dueTime(b));
}

/** A chore that needs a photo can't be finished on a dashboard, so it mustn't block the rest. */
export function doableHereFirst(queue: Chore[]): Chore[] {
  return [...queue].sort((a, b) => Number(a.requires_photo) - Number(b.requires_photo));
}

export interface ChoreGroup {
  /** Null for the chores nobody has yet. */
  member: Member | null;
  chores: Chore[];
}

export interface GroupOptions {
  /** Only this member's chores. */
  memberId?: string | null;
  showUnassigned?: boolean;
  /** The logged-in member's chores come first. */
  viewerId?: string | null;
}

/** Today's chores by member (yours first, then by name), then the unassigned ones. */
export function groupChores(state: HouseholdState, options: GroupOptions = {}): ChoreGroup[] {
  const members = Object.values(state.members)
    .filter((member) => !options.memberId || member.id === options.memberId)
    .sort((a, b) =>
      a.id === options.viewerId
        ? -1
        : b.id === options.viewerId
          ? 1
          : a.display_name.localeCompare(b.display_name),
    );
  const groups: ChoreGroup[] = members
    .map((member) => ({ member, chores: choreQueue(state.chores, member.id) }))
    .filter((group) => group.chores.length > 0);
  if (options.showUnassigned !== false) {
    const unassigned = state.chores
      .filter((chore) => !chore.assignee_id || !state.members[chore.assignee_id])
      .sort((a, b) => startedOrOverdueRank(a) - startedOrOverdueRank(b) || dueTime(a) - dueTime(b));
    if (unassigned.length > 0) groups.push({ member: null, chores: unassigned });
  }
  return groups;
}

export interface Standing {
  member: Member;
  /** The leaderboard score, or the points balance with a server that sends no score. */
  score: number;
  rank: number;
}

/** The leaderboard: score, then streak, as in the apps. Equal members share a rank. */
export function standings(state: HouseholdState, childrenOnly = false): Standing[] {
  const members = Object.values(state.members).filter(
    (member) => !childrenOnly || member.role === 'child',
  );
  const score = (member: Member) => member.leaderboard_points ?? member.points;
  members.sort(
    (a, b) =>
      score(b) - score(a) || b.streak - a.streak || a.display_name.localeCompare(b.display_name),
  );
  let rank = 0;
  return members.map((member, index) => {
    const previous = members[index - 1];
    if (!previous || score(previous) !== score(member) || previous.streak !== member.streak) {
      rank = index + 1;
    }
    return { member, score: score(member), rank };
  });
}

/** The local calendar day `offset` days from now, as YYYY-MM-DD. */
export function dayFrom(offset: number, now = new Date()): string {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  const two = (value: number) => String(value).padStart(2, '0');
  return `${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}`;
}

export function bookedBy(reward: Reward, date: string): string | null {
  return reward.bookings.find((booking) => booking.date === date)?.member_id ?? null;
}

/**
 * Which children the viewer may redeem for: a child only for themselves; a parent
 * or a shared screen for any child (the integration enforces the same).
 */
export function redeemableChildren(snapshot: Snapshot): Member[] {
  if (!snapshot.viewer.can_redeem) return [];
  const children = Object.values(snapshot.state.members).filter((member) => member.role === 'child');
  return snapshot.viewer.role === 'child'
    ? children.filter((member) => member.id === snapshot.viewer.member_id)
    : children;
}

/**
 * A child's login ticks off their own chores and unassigned ones, as in the app.
 * Parents and shared screens can tick off anyone's.
 */
export function canTick(chore: Chore, snapshot: Snapshot): boolean {
  const { viewer } = snapshot;
  if (!viewer.can_complete) return false;
  return viewer.role !== 'child' || !chore.assignee_id || chore.assignee_id === viewer.member_id;
}

/** Whether ticking a chore needs to ask who did it: nobody's chore, on a shared screen. */
export function needsDoer(chore: Chore, snapshot: Snapshot): boolean {
  return !chore.assignee_id && !snapshot.viewer.member_id;
}

/** What to say after an action, by the outcome the server reported. */
export function outcomeKey(outcome: unknown): string {
  return typeof outcome === 'string' && outcome ? `outcome.${outcome}` : 'outcome.done';
}

/** A readable reason from a failed service call. */
export function errorText(error: unknown, fallback: string): string {
  const message =
    error && typeof error === 'object' && 'message' in error
      ? String((error as { message: unknown }).message)
      : '';
  return message.replace(/^TaskBandit request failed: /, '') || fallback;
}
