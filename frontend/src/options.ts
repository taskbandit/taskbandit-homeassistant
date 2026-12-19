/** Each card's options: their defaults and how the editor shows them. */
import type { Translate } from './i18n';
import type { CardConfig, Snapshot } from './types';

export type CardKind = 'today' | 'simple' | 'scoreboard' | 'routines';

type Field = { name: string; selector: Record<string, unknown> };

interface CardOptions {
  tag: string;
  defaults: Record<string, unknown>;
  /** Label keys that differ from `editor.<name>`. */
  labels?: Record<string, string>;
  schema(snapshot: Snapshot | undefined, t: Translate): Field[];
  toForm(config: CardConfig): Record<string, unknown>;
  fromForm(config: CardConfig, value: Record<string, unknown>): CardConfig;
}

const common: Field[] = [
  { name: 'config_entry_id', selector: { config_entry: { integration: 'taskbandit' } } },
  { name: 'title', selector: { text: {} } },
];

const toggle = (name: string): Field => ({ name, selector: { boolean: {} } });

const select = (name: string, options: { value: string; label: string }[], multiple = false) => ({
  name,
  selector: { select: { mode: multiple ? 'list' : 'dropdown', multiple, options } },
});

const memberOptions = (snapshot: Snapshot | undefined) =>
  Object.values(snapshot?.state.members ?? {}).map((member) => ({
    value: member.id,
    label: member.display_name,
  }));

/**
 * Home Assistant keeps only what differs from the defaults, so the YAML stays short.
 * `memberDefault` is the menu entry that means "no member chosen".
 */
function options(
  tag: string,
  defaults: Record<string, unknown>,
  fields: (snapshot: Snapshot | undefined, t: Translate) => Field[],
  { memberDefault, labels }: { memberDefault?: string; labels?: Record<string, string> } = {},
): CardOptions {
  return {
    tag,
    defaults,
    labels,
    schema: (snapshot, t) => [...common, ...fields(snapshot, t)],
    toForm: (config) => ({
      ...defaults,
      ...(memberDefault ? { member: memberDefault } : {}),
      ...config,
    }),
    fromForm: (config, value) => {
      const next: CardConfig = { ...config, ...value, type: config.type };
      for (const [key, entry] of Object.entries(next)) {
        const unset =
          entry === undefined ||
          entry === '' ||
          (Array.isArray(entry) && entry.length === 0) ||
          (key in defaults && entry === defaults[key]) ||
          (key === 'member' && entry === memberDefault);
        if (unset) delete next[key];
      }
      return next;
    },
  };
}

export const CARDS: Record<CardKind, CardOptions> = {
  today: options(
    'taskbandit-today-card',
    { show_unassigned: true, show_approvals: true, confirm: true, mascot: true },
    (snapshot, t) => [
      select('member', [
        { value: 'all', label: t('editor.everyone') },
        { value: 'me', label: t('editor.member_auto') },
        ...memberOptions(snapshot),
      ]),
      toggle('show_unassigned'),
      toggle('show_approvals'),
      toggle('confirm'),
      toggle('mascot'),
    ],
    { memberDefault: 'all' },
  ),
  simple: options(
    'taskbandit-simple-view-card',
    { mascot: true },
    (snapshot, t) => [
      select('member', [
        { value: 'auto', label: t('editor.member_auto') },
        ...memberOptions(snapshot),
      ]),
      toggle('mascot'),
    ],
    { memberDefault: 'auto' },
  ),
  scoreboard: options(
    'taskbandit-scoreboard-card',
    { children_only: false, show_goal: true, show_rewards: true, mascot: true },
    () => [
      toggle('children_only'),
      toggle('show_goal'),
      toggle('show_rewards'),
      toggle('mascot'),
    ],
  ),
  routines: options(
    'taskbandit-routines-card',
    { confirm: false, mascot: true },
    (snapshot) => [
      select(
        'routines',
        Object.values(snapshot?.state.routines ?? {}).map((routine) => ({
          value: routine.id,
          label: routine.name,
        })),
        true,
      ),
      toggle('confirm'),
      toggle('mascot'),
    ],
    { labels: { confirm: 'editor.confirm_run' } },
  ),
};
