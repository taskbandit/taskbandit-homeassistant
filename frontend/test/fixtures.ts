/** A household and a stand-in for Home Assistant. */
import { vi } from 'vitest';
import '../src/index';
import type { CardConfig, Chore, Hass, Snapshot, Viewer } from '../src/types';
import { chore, member } from './fixtures-data';

export { chore, member };

export function viewer(extra: Partial<Viewer> = {}): Viewer {
  return {
    member_id: null,
    role: null,
    can_complete: true,
    can_run: true,
    can_approve: false,
    can_redeem: true,
    token_can_approve: true,
    ...extra,
  };
}

export const asParent = viewer({ member_id: 'tom', role: 'parent', can_approve: true });
export const asChild = viewer({ member_id: 'bea', role: 'child' });

export function snapshot(extra: {
  viewer?: Viewer;
  chores?: Chore[];
  state?: Partial<Snapshot['state']>;
} = {}): Snapshot {
  return {
    entry_id: 'entry-1',
    available: true,
    viewer: extra.viewer ?? viewer(),
    people: {},
    state: {
      household_name: 'Home',
      timezone: 'Europe/Budapest',
      members: {
        bea: member('bea', 'Bea', { leaderboard_points: 75, points: 340, streak: 5 }),
        max: member('max', 'Max', { leaderboard_points: 20, points: 30 }),
        tom: member('tom', 'Tom', { role: 'parent', leaderboard_points: 20, points: 120 }),
      },
      chores: extra.chores ?? [chore('dish', 'Empty the dishwasher')],
      goal: { id: 'g', title: 'Zoo trip', points: 820, target_points: 1000, progress: 0.82 },
      routines: { bed: { id: 'bed', name: 'Bedtime', enabled: true } },
      web_url: 'https://app.example.com',
      leaderboard_reset: 'weekly',
      approvals: [],
      rewards: {
        requires_approval: true,
        items: [
          {
            id: 'film',
            title: 'Film night',
            description: null,
            cost: 100,
            daily: false,
            bookings: [],
          },
        ],
        requests: [],
      },
      ...extra.state,
    },
  };
}

export interface FakeHass {
  hass: Hass;
  calls: { service: string; data: Record<string, unknown> }[];
  /** What went to Home Assistant's notification bar. */
  messages: string[];
  push(message: unknown): void;
  /** The connection to Home Assistant came back. */
  reconnect(): void;
}

export function fakeHass(first: Snapshot, respond: unknown = { outcome: 'completed' }): FakeHass {
  const calls: FakeHass['calls'] = [];
  let send: (message: unknown) => void = () => {};
  const ready = new Set<() => void>();
  const hass: Hass = {
    states: {},
    language: 'en',
    connection: {
      subscribeMessage: vi.fn(async (callback: (message: any) => void) => {
        send = callback;
        callback(first);
        return () => {};
      }),
      addEventListener: (_type, listener) => ready.add(listener),
      removeEventListener: (_type, listener) => ready.delete(listener),
    },
    callService: vi.fn(async (_domain, service, data = {}) => {
      calls.push({ service, data });
      return { response: respond as Record<string, unknown> };
    }),
    fetchWithAuth: vi.fn(),
  };
  return {
    hass,
    calls,
    messages: [],
    push: (message) => send(message),
    reconnect: () => ready.forEach((listener) => listener()),
  };
}

export async function settle(card: HTMLElement) {
  for (let i = 0; i < 3; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await (card as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  }
}

export async function mount(
  type: string,
  fake: FakeHass,
  config: Partial<CardConfig> = {},
): Promise<HTMLElement> {
  const card = document.createElement(type) as HTMLElement & {
    setConfig(config: CardConfig): void;
    hass: Hass;
  };
  card.setConfig({ type: `custom:${type}`, ...config });
  card.hass = fake.hass;
  card.addEventListener('hass-notification', (event) => {
    fake.messages.push((event as CustomEvent<{ message: string }>).detail.message);
  });
  document.body.append(card);
  await settle(card);
  return card;
}

export const root = (card: HTMLElement) => card.shadowRoot!;
export const text = (card: HTMLElement) => root(card).textContent!.replace(/\s+/g, ' ');

export function button(card: HTMLElement, label: string | RegExp): HTMLButtonElement {
  const found = [...root(card).querySelectorAll('button')].find((element) => {
    const name = element.getAttribute('aria-label') ?? element.textContent!.trim();
    return typeof label === 'string' ? name === label : label.test(name);
  });
  if (!found) throw new Error(`No button ${label} in: ${text(card)}`);
  return found;
}

export async function press(card: HTMLElement, label: string | RegExp) {
  button(card, label).click();
  await settle(card);
}
