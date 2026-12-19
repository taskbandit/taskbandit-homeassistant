/** Registers the TaskBandit cards with Home Assistant. */
import { CardEditor } from './editor';
import { translator } from './i18n';
import { CARDS, type CardKind } from './options';
import { RoutinesCard } from './routines-card';
import { ScoreboardCard } from './scoreboard-card';
import { SimpleViewCard } from './simple-view-card';
import { TodayCard } from './today-card';

const ELEMENTS: Record<CardKind, CustomElementConstructor> = {
  today: TodayCard,
  simple: SimpleViewCard,
  scoreboard: ScoreboardCard,
  routines: RoutinesCard,
};

const DOCS = 'https://github.com/kriziw/taskbandit-homeassistant#dashboard-cards';

interface CardInfo {
  type: string;
  name: string;
  description: string;
  preview: boolean;
  documentationURL: string;
}

const scope = window as unknown as { customCards?: CardInfo[] };
const t = translator(navigator.language);

if (!customElements.get('taskbandit-card-editor')) {
  customElements.define('taskbandit-card-editor', CardEditor);
}

for (const kind of Object.keys(ELEMENTS) as CardKind[]) {
  const { tag } = CARDS[kind];
  if (customElements.get(tag)) continue;
  customElements.define(tag, ELEMENTS[kind]);
  (scope.customCards ??= []).push({
    type: tag,
    name: t(`card.${kind}`),
    description: t(`card.${kind}_description`),
    preview: true,
    documentationURL: DOCS,
  });
}
