/** What `taskbandit/subscribe` sends (websocket.py) and the parts of Home Assistant used here. */

export type Role = 'admin' | 'parent' | 'child';

export interface Member {
  id: string;
  display_name: string;
  role: Role | null;
  points: number;
  streak: number;
  open_chores: number;
  overdue_chores: number;
  due_today: number;
  presence: 'home' | 'away' | null;
  leaderboard_points: number | null;
  awaiting_approval: number;
  simple_view: boolean;
}

export interface Step {
  id: string;
  title: string;
}

export interface Chore {
  id: string;
  title: string;
  group: string | null;
  assignee_id: string | null;
  due_at: string | null;
  overdue: boolean;
  state: string | null;
  requires_photo: boolean;
  points: number;
  steps: Step[];
}

export interface Approval {
  id: string;
  title: string;
  group: string | null;
  assignee_id: string | null;
  submitted_at: string | null;
  points: number;
  note: string | null;
  steps_done: number;
  steps_total: number;
  photos: string[];
}

export interface Reward {
  id: string;
  title: string;
  description: string | null;
  cost: number;
  daily: boolean;
  bookings: { member_id: string; date: string }[];
}

export interface RewardRequest {
  id: string;
  reward_id: string | null;
  title: string;
  member_id: string;
  points: number;
  date: string | null;
}

export interface Rewards {
  requires_approval: boolean;
  items: Reward[];
  requests: RewardRequest[];
}

export interface Goal {
  id: string | null;
  title: string;
  points: number;
  target_points: number;
  progress: number;
}

export interface Routine {
  id: string;
  name: string;
  enabled: boolean;
}

export interface HouseholdState {
  household_name: string;
  timezone: string | null;
  members: Record<string, Member>;
  chores: Chore[];
  goal: Goal | null;
  routines: Record<string, Routine>;
  web_url: string | null;
  leaderboard_reset: string | null;
  approvals: Approval[];
  rewards: Rewards | null;
}

export interface Viewer {
  member_id: string | null;
  role: Role | null;
  can_complete: boolean;
  can_run: boolean;
  can_approve: boolean;
  can_redeem: boolean;
  token_can_approve: boolean;
}

export interface Snapshot {
  entry_id: string;
  available: boolean;
  viewer: Viewer;
  /** Member id → person entity id. */
  people: Record<string, string>;
  state: HouseholdState;
}

export interface HassEntity {
  state: string;
  attributes: Record<string, unknown>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  locale?: { language?: string };
  language?: string;
  connection: {
    subscribeMessage<T>(
      callback: (message: T) => void,
      message: Record<string, unknown>,
      options?: { resubscribe?: boolean },
    ): Promise<() => Promise<void> | void>;
    /** "ready" fires when the connection is back after Home Assistant was away. */
    addEventListener(type: 'ready', listener: () => void): void;
    removeEventListener(type: 'ready', listener: () => void): void;
  };
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, unknown>,
    notifyOnError?: boolean,
    returnResponse?: boolean,
  ): Promise<{ response?: Record<string, unknown> }>;
  fetchWithAuth(path: string): Promise<Response>;
}

export interface CardConfig {
  type: string;
  config_entry_id?: string;
  title?: string;
  [option: string]: unknown;
}
