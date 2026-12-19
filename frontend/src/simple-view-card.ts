/**
 * TaskBandit's Simple view as a card: one chore at a time, its steps one by one,
 * one big button. No points tallies, leaderboard or full list.
 */
import { html, nothing, type TemplateResult } from 'lit';
import { TaskBanditCard, mascot } from './base';
import { choreQueue, doableHereFirst } from './logic';
import type { Chore, Member, Snapshot } from './types';

export class SimpleViewCard extends TaskBanditCard {
  static properties = {
    ...TaskBanditCard.properties,
    _picked: { state: true },
    _ticked: { state: true },
  };

  /** Who tapped their name on a shared screen. */
  declare private _picked: string | null;
  declare private _ticked: Set<string>;

  constructor() {
    super();
    this._picked = null;
    this._ticked = new Set();
  }

  getCardSize() {
    return 6;
  }

  protected renderCard(snapshot: Snapshot): TemplateResult {
    const { state, viewer } = snapshot;
    const chosen = this.config.member as string | undefined;
    const fixed = (chosen !== 'auto' && chosen) || viewer.member_id;
    const member = state.members[fixed || this._picked || ''];
    if (!member) return this.renderPicker(snapshot);

    const queue = doableHereFirst(choreQueue(state.chores, member.id));
    const chore = queue[0];
    return html`
      <header>
        ${this.avatar(snapshot, member)}
        <h2>${this.config.title || member.display_name}</h2>
        ${chore
          ? html`<span class="chip"
              >${queue.length > 1
                ? this.t('simple.left', { n: queue.length })
                : this.t('simple.last')}</span
            >`
          : nothing}
        ${fixed
          ? nothing
          : html`<button type="button" class="btn" @click=${() => (this._picked = null)}>
              ${this.t('simple.switch')}
            </button>`}
      </header>
      ${chore ? this.renderChore(snapshot, member, chore) : this.renderDone(member)}
    `;
  }

  private renderPicker(snapshot: Snapshot) {
    // Members set to Simple view first: they are who this card is for.
    const members = Object.values(snapshot.state.members).sort(
      (a, b) =>
        Number(b.simple_view) - Number(a.simple_view) ||
        a.display_name.localeCompare(b.display_name),
    );
    return html`
      <header><h2>${this.config.title || this.t('simple.who')}</h2></header>
      ${this.peopleGrid(snapshot, members, (member) => (this._picked = member.id))}
    `;
  }

  private renderChore(snapshot: Snapshot, member: Member, chore: Chore) {
    const next = chore.steps.find((step) => !this._ticked.has(step.id));
    const done = chore.steps.filter((step) => this._ticked.has(step.id)).length;
    return html`
      <p class="hero-title">${chore.title}</p>
      <div class="center">${this.choreChips(chore)}</div>
      ${chore.steps.length
        ? html`
            <div
              class="bar"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax=${chore.steps.length}
              aria-valuenow=${done}
            >
              <div style="width: ${(done / chore.steps.length) * 100}%"></div>
            </div>
            <ul class="steps">
              ${chore.steps.map((step) => {
                const ticked = this._ticked.has(step.id);
                return html`<li>
                  <button
                    type="button"
                    class="${ticked ? 'ticked' : ''} ${step === next ? 'current' : ''}"
                    aria-pressed=${ticked}
                    @click=${() => this.toggle(step.id)}
                  >
                    <ha-icon
                      icon=${ticked
                        ? 'mdi:checkbox-marked-circle'
                        : 'mdi:checkbox-blank-circle-outline'}
                    ></ha-icon>
                    <span>${step.title}</span>
                  </button>
                </li>`;
              })}
            </ul>
          `
        : nothing}
      ${!snapshot.viewer.can_complete
        ? html`<p class="muted">${this.t('no_complete_scope')}</p>`
        : chore.requires_photo
          ? html`<p>${this.t('needs_photo_explain', { title: chore.title })}</p>
              <div class="center">${this.appLink(snapshot)}</div>`
          : next
            ? html`<button type="button" class="btn primary big" @click=${() => this.toggle(next.id)}>
                ${this.t('simple.step_done', { step: next.title })}
              </button>`
            : html`<button
                type="button"
                class="btn accept big"
                ?disabled=${this._busy === chore.id}
                @click=${() => this.finish(member, chore)}
              >
                <ha-icon icon="mdi:check-bold"></ha-icon>
                ${this.t(chore.steps.length ? 'simple.finished' : 'simple.done')}
              </button>`}
    `;
  }

  private renderDone(member: Member) {
    return html`<div class="empty">
      ${this.config.mascot !== false
        ? html`<img src=${mascot('celebration')} alt="" />`
        : nothing}
      <p class="hero-title">${this.t('simple.all_done')}</p>
      <p class="muted">
        ${member.awaiting_approval
          ? this.t('simple.all_done_waiting', { n: member.awaiting_approval })
          : this.t('simple.all_done_body')}
      </p>
    </div>`;
  }

  private toggle(stepId: string) {
    const next = new Set(this._ticked);
    if (!next.delete(stepId)) next.add(stepId);
    this._ticked = next;
  }

  private finish(member: Member, chore: Chore) {
    void this.call(chore.id, 'complete_chore', {
      chore_id: chore.id,
      member_id: member.id,
      completed_step_ids: chore.steps.map((step) => step.id),
    });
  }
}
