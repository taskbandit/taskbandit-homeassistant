/**
 * The visual editor of the cards. It needs the household's members and routines,
 * which Home Assistant's static form description can't know.
 */
import { LitElement, html, nothing } from 'lit';
import { subscribeHousehold } from './feed';
import { translator } from './i18n';
import { CARDS, type CardKind } from './options';
import type { CardConfig, Hass, Snapshot } from './types';

export class CardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _snapshot: { state: true },
  };

  declare hass?: Hass;
  declare private _config?: CardConfig;
  declare private _snapshot?: Snapshot;
  private unsubscribe?: () => void;
  private subscribedTo?: string;

  setConfig(config: CardConfig) {
    this._config = config;
  }

  private get kind(): CardKind | undefined {
    const type = this._config?.type.replace(/^custom:/, '');
    return (Object.keys(CARDS) as CardKind[]).find((kind) => CARDS[kind].tag === type);
  }

  updated() {
    if (!this.hass || !this._config) return;
    const wanted = this._config.config_entry_id ?? '';
    if (this.unsubscribe && this.subscribedTo === wanted) return;
    this.unsubscribe?.();
    this.subscribedTo = wanted;
    this._snapshot = undefined;
    this.unsubscribe = subscribeHousehold(this.hass, wanted || undefined, (update) => {
      this._snapshot = update.snapshot;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
    this.unsubscribe = undefined;
  }

  render() {
    const kind = this.kind;
    if (!this.hass || !this._config || !kind) return nothing;
    const t = translator(this.hass.locale?.language ?? this.hass.language);
    const card = CARDS[kind];
    return html`<ha-form
      .hass=${this.hass}
      .data=${card.toForm(this._config)}
      .schema=${card.schema(this._snapshot, t)}
      .computeLabel=${(field: { name: string }) =>
        t(card.labels?.[field.name] ?? `editor.${field.name}`)}
      @value-changed=${(event: CustomEvent<{ value: Record<string, unknown> }>) => {
        event.stopPropagation();
        this.dispatchEvent(
          new CustomEvent('config-changed', {
            detail: { config: card.fromForm(this._config!, event.detail.value) },
            bubbles: true,
            composed: true,
          }),
        );
      }}
    ></ha-form>`;
  }
}
