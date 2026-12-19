import { describe, expect, it } from 'vitest';
import { TEXTS } from '../src/i18n';
import { choreQueue, dayFrom, groupChores, standings } from '../src/logic';
import { CARDS } from '../src/options';
import type { HouseholdState } from '../src/types';
import { chore, member } from './fixtures-data';

const household = (chores = [chore('a', 'A')]): HouseholdState => ({
  household_name: 'Home',
  timezone: null,
  members: { bea: member('bea', 'Bea'), al: member('al', 'Al') },
  chores,
  goal: null,
  routines: {},
  web_url: null,
  leaderboard_reset: null,
  approvals: [],
  rewards: null,
});

describe('chore order', () => {
  it('matches Simple view: started, overdue, today by time, sent back', () => {
    const chores = [
      chore('fix', 'f', { state: 'needs_fixes' }),
      chore('late', 'l', { due_at: '2026-01-01T18:00:00Z' }),
      chore('early', 'e', { due_at: '2026-01-01T08:00:00Z' }),
      chore('over', 'o', { overdue: true }),
      chore('going', 'g', { state: 'in_progress' }),
      chore('other', 'x', { assignee_id: 'al' }),
    ];
    expect(choreQueue(chores, 'bea').map((entry) => entry.id)).toEqual([
      'going',
      'over',
      'early',
      'late',
      'fix',
    ]);
  });

  it('groups by member with yours first and the unassigned last', () => {
    const chores = [
      chore('a', 'a'),
      chore('b', 'b', { assignee_id: 'al' }),
      chore('c', 'c', { assignee_id: null }),
      chore('d', 'd', { assignee_id: 'gone' }),
    ];
    const names = (viewerId?: string) =>
      groupChores(household(chores), { viewerId }).map((group) => group.member?.id ?? null);
    expect(names()).toEqual(['al', 'bea', null]);
    expect(names('bea')).toEqual(['bea', 'al', null]);
    expect(groupChores(household(chores), { showUnassigned: false })).toHaveLength(2);
  });
});

describe('leaderboard', () => {
  it('uses the points balance when the server sends no score', () => {
    const state = household();
    state.members.bea = member('bea', 'Bea', { leaderboard_points: null, points: 9 });
    state.members.al = member('al', 'Al', { leaderboard_points: null, points: 3 });
    expect(standings(state).map((row) => [row.member.id, row.score, row.rank])).toEqual([
      ['bea', 9, 1],
      ['al', 3, 2],
    ]);
  });
});

describe('days', () => {
  it('counts in local time, across months', () => {
    expect(dayFrom(1, new Date(2026, 0, 31, 23, 30))).toBe('2026-02-01');
  });
});

describe('options', () => {
  it('keeps only what differs from the defaults', () => {
    const base = { type: 'custom:taskbandit-today-card' };
    const form = CARDS.today.toForm(base);
    expect(form).toMatchObject({ member: 'all', confirm: true });
    expect(CARDS.today.fromForm(base, form)).toEqual(base);
    expect(
      CARDS.today.fromForm(base, { ...form, member: 'me', confirm: false, title: '' }),
    ).toEqual({ ...base, member: 'me', confirm: false });
  });

  it('forgets an emptied routine selection', () => {
    const base = { type: 'custom:taskbandit-routines-card', routines: ['a'] };
    expect(CARDS.routines.fromForm(base, { routines: [] })).toEqual({ type: base.type });
  });
});

describe('texts', () => {
  const placeholders = (value: string) => (value.match(/\{\w+\}/g) ?? []).sort();

  it.each(['de', 'hu'])('%s has every text with the same placeholders', (language) => {
    expect(Object.keys(TEXTS[language]).sort()).toEqual(Object.keys(TEXTS.en).sort());
    for (const [key, value] of Object.entries(TEXTS.en)) {
      const translated = TEXTS[language][key as keyof typeof TEXTS.en];
      expect([key, placeholders(translated)]).toEqual([key, placeholders(value)]);
    }
  });
});
