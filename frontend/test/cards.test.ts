// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  asChild,
  asParent,
  button,
  chore,
  fakeHass,
  mount,
  press,
  root,
  settle,
  snapshot,
  text,
  viewer,
} from './fixtures';

afterEach(() => (document.body.innerHTML = ''));

const DONE = 'Mark “Empty the dishwasher” done';

describe('all cards', () => {
  it('are offered in the card picker', () => {
    const offered = (window as unknown as { customCards: { type: string }[] }).customCards;
    expect(offered.map((card) => card.type)).toEqual([
      'taskbandit-today-card',
      'taskbandit-simple-view-card',
      'taskbandit-scoreboard-card',
      'taskbandit-routines-card',
    ]);
  });

  it('say so when the integration is missing', async () => {
    const fake = fakeHass(snapshot());
    fake.hass.connection.subscribeMessage = async () => {
      throw { code: 'not_found' };
    };
    const card = await mount('taskbandit-today-card', fake);
    expect(text(card)).toContain("TaskBandit isn't set up");
  });

  it('speak the language of the user', async () => {
    const fake = fakeHass(snapshot());
    fake.hass.locale = { language: 'de-AT' };
    const card = await mount('taskbandit-today-card', fake);
    expect(text(card)).toContain('Heute');
  });

  it('subscribe again after Home Assistant was away, until TaskBandit is loaded', async () => {
    const fake = fakeHass(snapshot());
    const card = await mount('taskbandit-today-card', fake);
    vi.useFakeTimers();
    try {
      let attempts = 0;
      fake.hass.connection.subscribeMessage = async (callback: (message: any) => void) => {
        if (++attempts === 1) throw { code: 'not_found' };
        callback(snapshot({ chores: [chore('bins', 'Take out the bins')] }));
        return () => {};
      };
      fake.reconnect();
      await vi.advanceTimersByTimeAsync(6000);
      expect(attempts).toBe(2);
    } finally {
      vi.useRealTimers();
    }
    await settle(card);
    expect(text(card)).toContain('Take out the bins');
    expect(text(card)).not.toContain("can't be reached");
  });

  it('follow updates and subscribe again after a reload', async () => {
    const fake = fakeHass(snapshot());
    const card = await mount('taskbandit-today-card', fake);
    fake.push(snapshot({ chores: [chore('bins', 'Take out the bins')] }));
    await settle(card);
    expect(text(card)).toContain('Take out the bins');
    fake.push({ ...snapshot(), available: false });
    await settle(card);
    expect(text(card)).toContain("can't be reached");
  });
});

describe('today card', () => {
  it('completes on the second tap', async () => {
    const fake = fakeHass(snapshot({ viewer: asChild }));
    const card = await mount('taskbandit-today-card', fake);
    await press(card, DONE);
    expect(fake.calls).toEqual([]);
    expect(text(card)).toContain('Tap again');
    await press(card, DONE);
    expect(fake.calls).toEqual([
      {
        service: 'complete_chore',
        data: { chore_id: 'dish', completed_step_ids: [], config_entry_id: 'entry-1' },
      },
    ]);
    expect(fake.messages).toEqual(['Done. Nice work!']);
  });

  it('sends the ticked steps', async () => {
    const steps = [
      { id: 's1', title: 'Top rack' },
      { id: 's2', title: 'Cutlery' },
    ];
    const fake = fakeHass(snapshot({ chores: [chore('dish', 'Empty the dishwasher', { steps })] }));
    const card = await mount('taskbandit-today-card', fake, { confirm: false });
    await press(card, '0/2');
    await press(card, 'Cutlery');
    await press(card, DONE);
    expect(fake.calls[0].data.completed_step_ids).toEqual(['s2']);
  });

  it("gives a child no tick button on someone else's chore", async () => {
    const chores = [chore('a', 'Hers'), chore('b', 'His', { assignee_id: 'max' })];
    const card = await mount('taskbandit-today-card', fakeHass(snapshot({ viewer: asChild, chores })));
    expect(button(card, 'Mark “Hers” done')).toBeDefined();
    expect(() => button(card, 'Mark “His” done')).toThrow();
  });

  it('asks who did an unassigned chore on a shared screen', async () => {
    const chores = [chore('plants', 'Water the plants', { assignee_id: null })];
    const fake = fakeHass(snapshot({ chores }));
    const card = await mount('taskbandit-today-card', fake, { confirm: false });
    await press(card, 'Mark “Water the plants” done');
    expect(text(card)).toContain('Who did it?');
    await press(card, /Max/);
    expect(fake.calls[0].data).toMatchObject({ chore_id: 'plants', member_id: 'max' });
  });

  it('points to the app for a chore that needs a photo', async () => {
    const chores = [chore('bins', 'Bins', { requires_photo: true })];
    const fake = fakeHass(snapshot({ chores }));
    const card = await mount('taskbandit-today-card', fake, { confirm: false });
    await press(card, 'Mark “Bins” done');
    expect(fake.calls).toEqual([]);
    expect(root(card).querySelector('dialog a')!.getAttribute('href')).toBe(
      'https://app.example.com',
    );
  });

  const approvals = [
    {
      id: 'room',
      title: 'Tidy your room',
      group: null,
      assignee_id: 'bea',
      submitted_at: null,
      points: 8,
      note: null,
      steps_done: 0,
      steps_total: 0,
      photos: [],
    },
  ];
  const requests = [
    { id: 'req', reward_id: 'film', title: 'Film night', member_id: 'bea', points: 100, date: null },
  ];
  const waiting = {
    approvals,
    rewards: { requires_approval: true, items: [], requests },
  };

  it('lets a parent approve, send back and answer reward requests', async () => {
    const fake = fakeHass(snapshot({ viewer: asParent, state: waiting }), { outcome: 'approved' });
    const card = await mount('taskbandit-today-card', fake);
    expect(text(card)).toContain('Bea wants “Film night”');
    await press(card, 'Approve');
    await press(card, 'Decline');
    await press(card, 'Send back');
    root(card).querySelector('textarea')!.value = ' Under the bed ';
    root(card).querySelector<HTMLButtonElement>('dialog .btn.primary')!.click();
    await settle(card);
    expect(fake.calls.map((call) => [call.service, call.data])).toEqual([
      ['approve_chore', { chore_id: 'room', config_entry_id: 'entry-1' }],
      [
        'resolve_reward_request',
        { request_id: 'req', approved: false, config_entry_id: 'entry-1' },
      ],
      [
        'send_back_chore',
        { chore_id: 'room', note: 'Under the bed', config_entry_id: 'entry-1' },
      ],
    ]);
  });

  it('only tells children that something is waiting', async () => {
    const fake = fakeHass(snapshot({ viewer: asChild, state: waiting }));
    const card = await mount('taskbandit-today-card', fake);
    expect(text(card)).toContain('2 waiting for a grown-up');
    expect(() => button(card, 'Approve')).toThrow();
  });

  it('tells a parent when the token may not approve', async () => {
    const old = viewer({ member_id: 'tom', role: 'parent', token_can_approve: false });
    const fake = fakeHass(snapshot({ viewer: old, state: waiting }));
    const card = await mount('taskbandit-today-card', fake);
    expect(text(card)).toContain('give TaskBandit a token that may approve');
  });

  it('can show one member only', async () => {
    const chores = [chore('a', 'Hers'), chore('b', 'His', { assignee_id: 'max' })];
    const fake = fakeHass(snapshot({ chores }));
    const card = await mount('taskbandit-today-card', fake, { member: 'max' });
    expect(text(card)).toContain('His');
    expect(text(card)).not.toContain('Hers');
  });
});

describe('simple view card', () => {
  it('asks who you are on a shared screen, then walks through the steps', async () => {
    const steps = [{ id: 's1', title: 'Top rack' }];
    const fake = fakeHass(snapshot({ chores: [chore('dish', 'Dishwasher', { steps })] }));
    const card = await mount('taskbandit-simple-view-card', fake);
    expect(text(card)).toContain('Who are you?');
    await press(card, /Bea/);
    expect(text(card)).toContain('Last one!');
    await press(card, 'Done: Top rack');
    await press(card, 'Finished!');
    expect(fake.calls[0].data).toMatchObject({
      chore_id: 'dish',
      member_id: 'bea',
      completed_step_ids: ['s1'],
    });
  });

  it("doesn't let a photo chore block the ones it can finish", async () => {
    const chores = [
      chore('bins', 'Bins', { requires_photo: true, overdue: true }),
      chore('dish', 'Dishwasher'),
    ];
    const fake = fakeHass(snapshot({ viewer: asChild, chores }));
    const card = await mount('taskbandit-simple-view-card', fake);
    expect(root(card).querySelector('.hero-title')!.textContent).toBe('Dishwasher');
  });

  it('celebrates, and says what still waits', async () => {
    const data = snapshot({ viewer: asChild, chores: [] });
    data.state.members.bea.awaiting_approval = 2;
    const card = await mount('taskbandit-simple-view-card', fakeHass(data));
    expect(text(card)).toContain('All done!');
    expect(text(card)).toContain('2 waiting for a grown-up to check');
    expect(root(card).querySelector('img')).not.toBeNull();
  });
});

describe('leaderboard card', () => {
  it('ranks by leaderboard score and shows the goal', async () => {
    const card = await mount('taskbandit-scoreboard-card', fakeHass(snapshot()));
    const rows = [...root(card).querySelectorAll('li.row')].map((row) =>
      row.textContent!.replace(/\s+/g, ' ').trim(),
    );
    expect(rows[0]).toMatch(/^1 .*Bea.*5-day streak.*340 to spend.*75/);
    expect(rows[1]).toMatch(/^2 .*Max/);
    expect(rows[2]).toMatch(/^2 .*Tom/);
    expect(text(card)).toContain('This week');
    expect(text(card)).toContain('180 to go');
  });

  it('confirms before spending points', async () => {
    const fake = fakeHass(snapshot(), { outcome: 'requested' });
    const card = await mount('taskbandit-scoreboard-card', fake);
    await press(card, 'Rewards for Bea');
    await press(card, 'Redeem');
    expect(text(card)).toContain("Spend 100 of Bea's points on “Film night”?");
    expect(fake.calls).toEqual([]);
    await press(card, 'Redeem');
    expect(fake.calls[0].data).toEqual({
      reward_id: 'film',
      member_id: 'bea',
      config_entry_id: 'entry-1',
    });
    expect(root(card).querySelector('dialog')).toBeNull();
  });

  it('keeps the reason inside the dialog when redeeming fails', async () => {
    const fake = fakeHass(snapshot());
    fake.hass.callService = async () => {
      throw { message: 'TaskBandit request failed: Not enough points' };
    };
    const card = await mount('taskbandit-scoreboard-card', fake);
    await press(card, 'Rewards for Bea');
    await press(card, 'Redeem');
    await press(card, 'Redeem');
    expect(root(card).querySelector('dialog [role="alert"]')!.textContent).toBe(
      'Not enough points',
    );
  });

  it('offers a child only their own rewards', async () => {
    const card = await mount('taskbandit-scoreboard-card', fakeHass(snapshot({ viewer: asChild })));
    expect(button(card, 'Rewards for Bea')).toBeDefined();
    expect(() => button(card, 'Rewards for Max')).toThrow();
  });
});

describe('routines card', () => {
  it('runs a routine and shows how it went', async () => {
    const fake = fakeHass(snapshot(), { status: 'partial' });
    const card = await mount('taskbandit-routines-card', fake);
    await press(card, 'Run Bedtime');
    expect(fake.calls[0]).toEqual({
      service: 'run_routine',
      data: { routine_id: 'bed', config_entry_id: 'entry-1' },
    });
    expect(text(card)).toContain('Partly done');
  });

  it('shows why a call failed', async () => {
    const fake = fakeHass(snapshot());
    fake.hass.callService = async () => {
      throw { message: 'TaskBandit request failed: Routines are turned off' };
    };
    const card = await mount('taskbandit-routines-card', fake);
    await press(card, 'Run Bedtime');
    expect(fake.messages).toEqual(['Routines are turned off']);
  });
});
