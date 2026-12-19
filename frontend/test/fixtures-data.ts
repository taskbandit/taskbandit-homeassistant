/** Test records that need no browser. */
import type { Chore, Member } from '../src/types';

export function member(id: string, name: string, extra: Partial<Member> = {}): Member {
  return {
    id,
    display_name: name,
    role: 'child',
    points: 100,
    streak: 0,
    open_chores: 0,
    overdue_chores: 0,
    due_today: 0,
    presence: null,
    leaderboard_points: 10,
    awaiting_approval: 0,
    simple_view: false,
    ...extra,
  };
}

export function chore(id: string, title: string, extra: Partial<Chore> = {}): Chore {
  return {
    id,
    title,
    group: null,
    assignee_id: 'bea',
    due_at: null,
    overdue: false,
    state: 'assigned',
    requires_photo: false,
    points: 5,
    steps: [],
    ...extra,
  };
}
