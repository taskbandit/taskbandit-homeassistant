/** What every TaskBandit card does: subscribe, render its states, act, ask, report. */
import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { subscribeHousehold, type FeedUpdate } from './feed';
import { translator, type Translate } from './i18n';
import { errorText, outcomeKey } from './logic';
import { styles } from './styles';
import type { CardConfig, Chore, Hass, Member, Snapshot } from './types';

const ERROR_MS = 6000;
const ARMED_MS = 3000;
const TONES = ['--tb-sky', '--tb-gold', '--tb-mint', '--tb-coral'];

// The images sit next to the built file; kept in a variable so tools don't rewrite it.
const here = import.meta.url;
export const mascot = (pose: 'celebration' | 'thinking') =>
  new URL(`mascot-${pose}.png`, here).href;

interface Dialog {
  /** Rendered on every update, so a dialog never shows stale data. */
  body: (snapshot: Snapshot) => TemplateResult;
}

export abstract class TaskBanditCard extends LitElement {
  static styles = styles;

  static properties = {
    _update: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _dialog: { state: true },
    _armed: { state: true },
  };

  declare protected _update: FeedUpdate;
  declare protected _error: string | null;
  declare protected _busy: string | null;
  declare protected _dialog: Dialog | null;
  declare protected _armed: string | null;

  protected config!: CardConfig;
  private _hass?: Hass;
  private unsubscribe?: () => void;
  private subscribedTo?: string;
  private looks = '';
  private toastTimer?: ReturnType<typeof setTimeout>;
  private armedTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this._update = {};
    this._error = null;
    this._busy = null;
    this._dialog = null;
    this._armed = null;
  }

  static getConfigElement() {
    return document.createElement('taskbandit-card-editor');
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config: CardConfig) {
    if (!config) throw new Error('Invalid configuration');
    this.config = config;
    this.subscribe();
    this.requestUpdate();
  }

  set hass(hass: Hass) {
    this._hass = hass;
    this.subscribe();
    // Home Assistant sets this on every state change; redraw only for what we read from it.
    const looks = [
      hass.locale?.language ?? hass.language,
      ...Object.values(this._update.snapshot?.people ?? {}).map(
        (person) => hass.states[person]?.attributes.entity_picture,
      ),
    ].join('|');
    if (looks !== this.looks) {
      this.looks = looks;
      this.requestUpdate();
    }
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  connectedCallback() {
    super.connectedCallback();
    this.subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.subscribedTo = undefined;
    clearTimeout(this.toastTimer);
    clearTimeout(this.armedTimer);
  }

  private subscribe() {
    if (!this.isConnected || !this._hass || !this.config) return;
    const wanted = this.config.config_entry_id ?? '';
    if (this.unsubscribe && this.subscribedTo === wanted) return;
    this.unsubscribe?.();
    this.subscribedTo = wanted;
    this.unsubscribe = subscribeHousehold(this._hass, wanted || undefined, (update) => {
      this._update = update;
    });
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    const dialog = this.renderRoot.querySelector('dialog');
    if (dialog && !dialog.open) dialog.showModal?.();
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  protected get t(): Translate {
    return translator(this._hass?.locale?.language ?? this._hass?.language);
  }

  protected get language(): string {
    return this._hass?.locale?.language ?? this._hass?.language ?? 'en';
  }

  render() {
    if (!this.config) return nothing;
    const { snapshot, error } = this._update;
    if (!snapshot) {
      const key =
        error === 'not_found' || error === 'choose_household' ? error : error ? 'unknown' : null;
      return html`<ha-card>
        <p class="muted" role="status">${key ? this.t(`error.${key}`) : this.t('loading')}</p>
      </ha-card>`;
    }
    return html`<ha-card>
      ${this.renderCard(snapshot)}
      ${!snapshot.available || error
        ? html`<p class="stale" role="status">${this.t('stale')}</p>`
        : nothing}
      ${this._dialog
        ? html`<dialog
            @close=${() => this.closeDialog()}
            @click=${(event: Event) => {
              // A click on the dialog element itself is a click on the backdrop.
              if (event.target === event.currentTarget) this.closeDialog();
            }}
          >
            <div>${this._dialog.body(snapshot)}</div>
          </dialog>`
        : nothing}
    </ha-card>`;
  }

  protected abstract renderCard(snapshot: Snapshot): TemplateResult;

  protected openDialog(body: Dialog['body']) {
    this._dialog = { body };
  }

  protected closeDialog() {
    this._dialog = null;
    this._error = null;
  }

  /**
   * Say what happened in Home Assistant's notification bar. An open dialog covers
   * that bar, so it also keeps an error to show inside itself.
   */
  protected toast(text: string, error = false) {
    this.dispatchEvent(
      new CustomEvent('hass-notification', {
        detail: { message: text },
        bubbles: true,
        composed: true,
      }),
    );
    clearTimeout(this.toastTimer);
    this._error = error ? text : null;
    if (error) this.toastTimer = setTimeout(() => (this._error = null), ERROR_MS);
  }

  /** True on the second tap; the first arms the button for a moment. */
  protected confirmTap(key: string, needed: boolean): boolean {
    clearTimeout(this.armedTimer);
    if (!needed || this._armed === key) {
      this._armed = null;
      return true;
    }
    this._armed = key;
    this.armedTimer = setTimeout(() => (this._armed = null), ARMED_MS);
    return false;
  }

  /** Call a TaskBandit service as the logged-in user. Returns its response, or null. */
  protected async call(
    key: string,
    service: string,
    data: Record<string, unknown>,
    { quiet = false } = {},
  ): Promise<Record<string, unknown> | null> {
    const snapshot = this._update.snapshot;
    if (!this._hass || !snapshot || this._busy) return null;
    this._busy = key;
    try {
      const result = await this._hass.callService(
        'taskbandit',
        service,
        { ...data, config_entry_id: snapshot.entry_id },
        undefined,
        false,
        true,
      );
      const response = result?.response ?? {};
      if (!quiet) this.toast(this.t(outcomeKey(response.outcome)));
      return response;
    } catch (error) {
      this.toast(errorText(error, this.t('action_failed')), true);
      return null;
    } finally {
      this._busy = null;
    }
  }

  protected memberName(snapshot: Snapshot, id: string | null): string {
    return (id && snapshot.state.members[id]?.display_name) || this.t('someone');
  }

  /** The member's Home Assistant picture, else their initial on a brand colour. */
  protected avatar(snapshot: Snapshot, member: Member, showPresence = false) {
    const person = snapshot.people[member.id];
    const picture = person ? this._hass?.states[person]?.attributes.entity_picture : undefined;
    const tone = TONES[[...member.id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % TONES.length];
    const presence = showPresence ? member.presence : null;
    return html`<span class="avatar" style="--tone: var(${tone})">
      ${typeof picture === 'string'
        ? html`<img src=${picture} alt="" />`
        : html`<span aria-hidden="true">${member.display_name.slice(0, 1).toUpperCase()}</span>`}
      ${presence
        ? html`<span
            class="presence ${presence}"
            role="img"
            aria-label=${this.t(`score.${presence}`)}
            title=${this.t(`score.${presence}`)}
          ></span>`
        : nothing}
    </span>`;
  }

  protected peopleGrid(snapshot: Snapshot, members: Member[], pick: (member: Member) => void) {
    return html`<div class="people">
      ${members.map(
        (member) =>
          html`<button type="button" class="person" @click=${() => pick(member)}>
            ${this.avatar(snapshot, member)}
            <span>${member.display_name}</span>
          </button>`,
      )}
    </div>`;
  }

  /** "Who did it?" for a chore nobody has, on a shared screen. */
  protected askWho(chore: Chore, done: (memberId: string) => void) {
    this.openDialog(
      (snapshot) => html`
        <h3>${this.t('who_did_it')}</h3>
        <p class="muted">${chore.title}</p>
        ${this.peopleGrid(snapshot, Object.values(snapshot.state.members), (member) => {
          this.closeDialog();
          done(member.id);
        })}
        <button type="button" class="btn" @click=${() => this.closeDialog()}>
          ${this.t('cancel')}
        </button>
      `,
    );
  }

  /** Chores that need a photo are finished in the app. */
  protected explainPhoto(chore: Chore) {
    this.openDialog(
      (snapshot) => html`
        <h3>${this.t('needs_photo')}</h3>
        <p>${this.t('needs_photo_explain', { title: chore.title })}</p>
        <div class="actions">
          <button type="button" class="btn" @click=${() => this.closeDialog()}>
            ${this.t('close')}
          </button>
          ${this.appLink(snapshot)}
        </div>
      `,
    );
  }

  protected appLink(snapshot: Snapshot) {
    return snapshot.state.web_url
      ? html`<a
          class="btn primary"
          href=${snapshot.state.web_url}
          target="_blank"
          rel="noopener noreferrer"
          >${this.t('open_app')}</a
        >`
      : nothing;
  }

  protected choreChips(chore: Chore) {
    const time = chore.due_at
      ? new Intl.DateTimeFormat(this.language, { hour: 'numeric', minute: '2-digit' }).format(
          new Date(chore.due_at),
        )
      : null;
    return html`<span class="chips">
      ${chore.overdue
        ? html`<span class="chip late"
            ><ha-icon icon="mdi:clock-alert-outline"></ha-icon>${this.t('overdue')}</span
          >`
        : time
          ? html`<span class="chip">${this.t('due', { time })}</span>`
          : nothing}
      ${chore.state === 'in_progress'
        ? html`<span class="chip done">${this.t('in_progress')}</span>`
        : nothing}
      ${chore.state === 'needs_fixes'
        ? html`<span class="chip late">${this.t('needs_fixes')}</span>`
        : nothing}
      ${chore.points
        ? html`<span class="chip points"
            ><ha-icon icon="mdi:star"></ha-icon>${this.t('points_short', { n: chore.points })}</span
          >`
        : nothing}
      ${chore.requires_photo
        ? html`<span class="chip"
            ><ha-icon icon="mdi:camera-outline"></ha-icon>${this.t('needs_photo')}</span
          >`
        : nothing}
    </span>`;
  }
}
