/** One tap per routine, showing how the run went. */
import { html, nothing, type TemplateResult } from 'lit';
import { TaskBanditCard, mascot } from './base';
import type { Routine, Snapshot } from './types';

const STATUS_ICON: Record<string, string> = {
  succeeded: 'mdi:check-circle',
  partial: 'mdi:alert-circle',
  skipped: 'mdi:skip-next-circle',
  failed: 'mdi:close-circle',
};
const RESULT_MS = 6000;

export class RoutinesCard extends TaskBanditCard {
  static properties = {
    ...TaskBanditCard.properties,
    _results: { state: true },
  };

  /** Routine id → status of the run just made from here. */
  declare private _results: Record<string, string>;
  private resultTimers = new Map<string, ReturnType<typeof setTimeout>>();

  constructor() {
    super();
    this._results = {};
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    for (const timer of this.resultTimers.values()) clearTimeout(timer);
    this.resultTimers.clear();
    this._results = {};
  }

  getCardSize() {
    const state = this._update.snapshot?.state;
    return state ? 1 + Math.ceil(Object.keys(state.routines).length / 2) * 2 : 3;
  }

  protected renderCard(snapshot: Snapshot): TemplateResult {
    const wanted = Array.isArray(this.config.routines) ? (this.config.routines as string[]) : [];
    const all = snapshot.state.routines;
    const routines = (
      wanted.length
        ? wanted.map((id) => all[id]).filter((routine): routine is Routine => Boolean(routine))
        : Object.values(all).sort((a, b) => a.name.localeCompare(b.name))
    ).filter((routine) => routine.enabled);

    return html`
      <header><h2>${this.config.title || this.t('routines.title')}</h2></header>
      ${!snapshot.viewer.can_run && routines.length
        ? html`<p class="muted">${this.t('routines.no_scope')}</p>`
        : nothing}
      ${routines.length
        ? html`<div class="routines">
            ${routines.map((routine) => this.renderRoutine(snapshot, routine))}
          </div>`
        : html`<div class="empty">
            ${this.config.mascot !== false
              ? html`<img src=${mascot('thinking')} alt="" />`
              : nothing}
            <p>${this.t('routines.empty')}</p>
          </div>`}
    `;
  }

  private renderRoutine(snapshot: Snapshot, routine: Routine) {
    const running = this._busy === routine.id;
    const armed = this._armed === routine.id;
    const status = this._results[routine.id];
    return html`<button
      type="button"
      class="routine ${armed ? 'armed' : ''}"
      aria-label=${this.t('routines.run', { name: routine.name })}
      ?disabled=${!snapshot.viewer.can_run || running}
      @click=${() => this.run(routine)}
    >
      <ha-icon
        icon=${running
          ? 'mdi:progress-clock'
          : status
            ? (STATUS_ICON[status] ?? STATUS_ICON.succeeded)
            : 'mdi:play-circle-outline'}
      ></ha-icon>
      <span class="name">${routine.name}</span>
      <span class="muted" aria-live="polite">
        ${armed
          ? this.t('tap_again')
          : running
            ? this.t('routines.running')
            : status
              ? this.t(`routines.${status}`)
              : ''}
      </span>
    </button>`;
  }

  private async run(routine: Routine) {
    if (!this.confirmTap(routine.id, this.config.confirm === true)) return;
    const run = await this.call(
      routine.id,
      'run_routine',
      { routine_id: routine.id },
      { quiet: true },
    );
    if (!run) return;
    const status = typeof run.status === 'string' ? run.status : 'succeeded';
    this._results = { ...this._results, [routine.id]: status };
    clearTimeout(this.resultTimers.get(routine.id));
    this.resultTimers.set(
      routine.id,
      setTimeout(() => {
        const { [routine.id]: _done, ...rest } = this._results;
        this._results = rest;
      }, RESULT_MS),
    );
  }
}
