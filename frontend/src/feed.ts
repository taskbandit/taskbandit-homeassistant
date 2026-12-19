/**
 * One live subscription per household, shared by every card on the dashboard.
 * It subscribes again after the integration reloads (new token, changed mapping)
 * and after Home Assistant was away. Home Assistant's own resubscribe gives up if
 * TaskBandit isn't loaded yet at that moment, which would freeze a wall tablet.
 */
import type { Hass, Snapshot } from './types';

export interface FeedUpdate {
  snapshot?: Snapshot;
  error?: string;
}

type Listener = (update: FeedUpdate) => void;

const RETRY_MS = 5000;

class Feed {
  private listeners = new Set<Listener>();
  private unsubscribe?: () => Promise<void> | void;
  private retry?: ReturnType<typeof setTimeout>;
  private generation = 0;
  private last: FeedUpdate = {};

  constructor(
    private hass: Hass,
    private readonly entryId: string | undefined,
  ) {}

  add(hass: Hass, listener: Listener): () => void {
    this.hass = hass;
    this.listeners.add(listener);
    if (this.listeners.size === 1) {
      hass.connection.addEventListener('ready', this.reconnected);
      void this.start();
    } else if (this.last.snapshot || this.last.error) listener(this.last);
    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size > 0) return;
      this.hass.connection.removeEventListener('ready', this.reconnected);
      this.stop();
    };
  }

  private readonly reconnected = () => {
    // The old subscription went with the old connection: nothing to unsubscribe.
    this.unsubscribe = undefined;
    this.stop();
    void this.start();
  };

  private publish(update: FeedUpdate) {
    this.last = update;
    for (const listener of this.listeners) listener(update);
  }

  private async start() {
    const generation = ++this.generation;
    try {
      const unsubscribe = await this.hass.connection.subscribeMessage<
        Snapshot | { unloaded: true }
      >(
        (message) => {
          if (generation !== this.generation) return;
          if ('unloaded' in message) this.restart();
          else this.publish({ snapshot: message });
        },
        {
          type: 'taskbandit/subscribe',
          ...(this.entryId ? { config_entry_id: this.entryId } : {}),
        },
        { resubscribe: false },
      );
      if (generation !== this.generation) void unsubscribe();
      else this.unsubscribe = unsubscribe;
    } catch (error) {
      if (generation !== this.generation) return;
      const code = (error as { code?: string })?.code ?? 'unknown';
      this.publish({ ...this.last, error: code });
      // Not set up yet, or still loading after a restart: try again shortly.
      this.retry = setTimeout(() => void this.start(), RETRY_MS);
    }
  }

  private restart() {
    this.stop();
    this.retry = setTimeout(() => void this.start(), RETRY_MS);
  }

  private stop() {
    this.generation += 1;
    clearTimeout(this.retry);
    const unsubscribe = this.unsubscribe;
    this.unsubscribe = undefined;
    // The connection may already have dropped the subscription.
    if (unsubscribe) void Promise.resolve(unsubscribe()).catch(() => {});
  }
}

const feeds = new WeakMap<object, Map<string, Feed>>();

export function subscribeHousehold(
  hass: Hass,
  entryId: string | undefined,
  listener: Listener,
): () => void {
  let byEntry = feeds.get(hass.connection);
  if (!byEntry) feeds.set(hass.connection, (byEntry = new Map()));
  let feed = byEntry.get(entryId ?? '');
  if (!feed) byEntry.set(entryId ?? '', (feed = new Feed(hass, entryId)));
  return feed.add(hass, listener);
}
