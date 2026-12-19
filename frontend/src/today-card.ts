/** Today's and overdue chores by member, what nobody has, and what waits for a parent. */
import { html, nothing, type TemplateResult } from 'lit';
import { TaskBanditCard, mascot } from './base';
import { canTick, groupChores, needsDoer } from './logic';
import type { Approval, Chore, RewardRequest, Snapshot } from './types';

export class TodayCard extends TaskBanditCard {
  static properties = {
    ...TaskBanditCard.properties,
    _open: { state: true },
    _ticked: { state: true },
    _photos: { state: true },
  };

  /** The chore whose steps are showing. */
  declare private _open: string | null;
  declare private _ticked: Set<string>;
  /** Object URLs of the proof photos in the open dialog. */
  declare private _photos: string[];

  constructor() {
    super();
    this._open = null;
    this._ticked = new Set();
    this._photos = [];
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.releasePhotos();
  }

  getCardSize() {
    const state = this._update.snapshot?.state;
    return state ? Math.min(12, 2 + state.chores.length) : 4;
  }

  protected renderCard(snapshot: Snapshot): TemplateResult {
    const { state, viewer } = snapshot;
    const wanted = this.config.member as string | undefined;
    const memberId = wanted === 'me' ? viewer.member_id : wanted === 'all' ? null : wanted || null;
    const groups = groupChores(state, {
      memberId,
      showUnassigned: this.config.show_unassigned !== false,
      viewerId: viewer.member_id,
    });
    const shown = groups.flatMap((group) => group.chores);
    const overdue = shown.filter((chore) => chore.overdue).length;

    return html`
      <header>
        <h2>${this.config.title || this.t('today.title')}</h2>
        ${overdue
          ? html`<span class="chip late">${this.t('today.overdue_count', { n: overdue })}</span>`
          : nothing}
        ${shown.length - overdue
          ? html`<span class="chip"
              >${this.t('today.due_count', { n: shown.length - overdue })}</span
            >`
          : nothing}
      </header>
      ${this.config.show_approvals !== false ? this.renderWaiting(snapshot) : nothing}
      ${!viewer.can_complete && shown.length
        ? html`<p class="muted">${this.t('no_complete_scope')}</p>`
        : nothing}
      ${groups.length === 0
        ? html`<div class="empty">
            ${this.config.mascot !== false
              ? html`<img src=${mascot('celebration')} alt="" />`
              : nothing}
            <p>${this.t('today.empty')}</p>
          </div>`
        : groups.map(
            (group) => html`
              <section class="group">
                <div class="group-head">
                  ${group.member
                    ? this.avatar(snapshot, group.member, true)
                    : html`<span class="avatar" style="--tone: var(--tb-gold)"
                        ><ha-icon icon="mdi:hand-wave-outline"></ha-icon
                      ></span>`}
                  <h3>${group.member?.display_name ?? this.t('today.up_for_grabs')}</h3>
                  <span class="muted">${group.chores.length}</span>
                </div>
                <ul>
                  ${group.chores.map((chore) => this.renderChore(snapshot, chore))}
                </ul>
              </section>
            `,
          )}
    `;
  }

  private renderChore(snapshot: Snapshot, chore: Chore) {
    const armed = this._armed === chore.id;
    const ticked = chore.steps.filter((step) => this._ticked.has(step.id)).length;
    const open = this._open === chore.id;
    return html`<li>
      <div class="row ${chore.overdue ? 'overdue' : ''}">
        ${canTick(chore, snapshot)
          ? html`<button
              type="button"
              class="check ${armed ? 'armed' : ''}"
              aria-label=${this.t('today.complete', { title: chore.title })}
              ?disabled=${this._busy === chore.id}
              @click=${() => this.tick(snapshot, chore)}
            >
              <span><ha-icon icon="mdi:check"></ha-icon></span>
            </button>`
          : nothing}
        <div class="grow">
          <span class="name">${chore.title}</span>
          ${armed
            ? html`<span class="chip done" role="status">${this.t('tap_again')}</span>`
            : this.choreChips(chore)}
        </div>
        ${chore.steps.length
          ? html`<button
              type="button"
              class="btn"
              aria-expanded=${open}
              @click=${() => (this._open = open ? null : chore.id)}
            >
              <ha-icon icon=${open ? 'mdi:chevron-up' : 'mdi:format-list-checks'}></ha-icon>
              <span class="hide-narrow">${ticked}/${chore.steps.length}</span>
            </button>`
          : nothing}
      </div>
      ${open ? this.renderSteps(chore) : nothing}
    </li>`;
  }

  private renderSteps(chore: Chore) {
    return html`<ul class="steps" style="margin: 6px 0 0 12px">
      ${chore.steps.map((step) => {
        const done = this._ticked.has(step.id);
        return html`<li>
          <button
            type="button"
            class=${done ? 'ticked' : ''}
            aria-pressed=${done}
            @click=${() => {
              const next = new Set(this._ticked);
              if (!next.delete(step.id)) next.add(step.id);
              this._ticked = next;
            }}
          >
            <ha-icon
              icon=${done ? 'mdi:checkbox-marked-circle' : 'mdi:checkbox-blank-circle-outline'}
            ></ha-icon>
            <span>${step.title}</span>
          </button>
        </li>`;
      })}
    </ul>`;
  }

  private tick(snapshot: Snapshot, chore: Chore) {
    if (chore.requires_photo) return this.explainPhoto(chore);
    if (!this.confirmTap(chore.id, this.config.confirm !== false)) return;
    const complete = (memberId?: string) =>
      this.call(chore.id, 'complete_chore', {
        chore_id: chore.id,
        ...(memberId ? { member_id: memberId } : {}),
        completed_step_ids: chore.steps
          .map((step) => step.id)
          .filter((id) => this._ticked.has(id)),
      });
    if (needsDoer(chore, snapshot)) return this.askWho(chore, complete);
    void complete();
  }

  // ── What waits for a parent ────────────────────────────────────────────

  private renderWaiting(snapshot: Snapshot) {
    const { state, viewer } = snapshot;
    const requests = state.rewards?.requests ?? [];
    const count = state.approvals.length + requests.length;
    if (!count) return nothing;
    if (!viewer.can_approve) {
      const adult = viewer.role === 'admin' || viewer.role === 'parent';
      return html`<p class="muted">
        ${adult && !viewer.token_can_approve
          ? this.t('today.token_no_approve')
          : this.t('waiting_count', { n: count })}
      </p>`;
    }
    return html`<section class="group">
      <div class="group-head">
        <h3>${this.t('today.approvals')}</h3>
        <span class="muted">${count}</span>
      </div>
      <ul>
        ${state.approvals.map((approval) => this.renderApproval(snapshot, approval))}
        ${requests.map((request) => this.renderRequest(snapshot, request))}
      </ul>
    </section>`;
  }

  private renderApproval(snapshot: Snapshot, approval: Approval) {
    const busy = this._busy === approval.id;
    return html`<li class="row" style="flex-wrap: wrap">
      <div class="grow" style="flex-basis: 140px">
        <span class="name">${approval.title}</span>
        <span class="chips">
          <span class="chip">${this.memberName(snapshot, approval.assignee_id)}</span>
          ${approval.steps_total
            ? html`<span class="chip"
                >${this.t('today.steps', {
                  done: approval.steps_done,
                  total: approval.steps_total,
                })}</span
              >`
            : nothing}
          ${approval.points
            ? html`<span class="chip points"
                ><ha-icon icon="mdi:star"></ha-icon>${this.t('points_short', {
                  n: approval.points,
                })}</span
              >`
            : nothing}
        </span>
        ${approval.note ? html`<p class="muted">“${approval.note}”</p>` : nothing}
      </div>
      <div class="actions">
        ${approval.photos.length
          ? html`<button
              type="button"
              class="btn icon"
              aria-label=${this.t('today.photo')}
              title=${this.t('today.photo')}
              @click=${() => this.showPhotos(approval)}
            >
              <ha-icon icon="mdi:camera-outline"></ha-icon>
            </button>`
          : nothing}
        <button type="button" class="btn" ?disabled=${busy} @click=${() => this.sendBack(approval)}>
          ${this.t('today.send_back')}
        </button>
        <button
          type="button"
          class="btn accept"
          ?disabled=${busy}
          @click=${() => this.call(approval.id, 'approve_chore', { chore_id: approval.id })}
        >
          <ha-icon icon="mdi:check"></ha-icon>${this.t('today.approve')}
        </button>
      </div>
    </li>`;
  }

  private renderRequest(snapshot: Snapshot, request: RewardRequest) {
    const resolve = (approved: boolean) =>
      this.call(request.id, 'resolve_reward_request', { request_id: request.id, approved });
    const busy = this._busy === request.id;
    return html`<li class="row" style="flex-wrap: wrap">
      <div class="grow" style="flex-basis: 140px">
        <span class="name"
          >${this.t('today.wants', {
            name: this.memberName(snapshot, request.member_id),
            title: request.title,
          })}</span
        >
        <span class="chips">
          <span class="chip points"
            ><ha-icon icon="mdi:gift-outline"></ha-icon>${this.t('points_short', {
              n: request.points,
            })}</span
          >
          ${request.date ? html`<span class="chip">${this.day(request.date)}</span>` : nothing}
        </span>
      </div>
      <div class="actions">
        <button type="button" class="btn" ?disabled=${busy} @click=${() => resolve(false)}>
          ${this.t('today.decline')}
        </button>
        <button type="button" class="btn accept" ?disabled=${busy} @click=${() => resolve(true)}>
          <ha-icon icon="mdi:check"></ha-icon>${this.t('today.approve')}
        </button>
      </div>
    </li>`;
  }

  /** "Sun 20 Dec" for a booked day such as 2026-12-20. */
  private day(date: string) {
    return new Intl.DateTimeFormat(this.language, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(new Date(`${date}T12:00:00`));
  }

  private sendBack(approval: Approval) {
    this.openDialog(
      (snapshot) => html`
        <h3>${approval.title}</h3>
        <label>
          <span class="muted"
            >${this.t('today.note')} · ${this.memberName(snapshot, approval.assignee_id)}</span
          >
          <textarea rows="3" maxlength="500"></textarea>
        </label>
        <div class="actions">
          <button type="button" class="btn" @click=${() => this.closeDialog()}>
            ${this.t('cancel')}
          </button>
          <button
            type="button"
            class="btn primary"
            @click=${() => {
              const note = this.renderRoot.querySelector('textarea')?.value.trim();
              this.closeDialog();
              void this.call(approval.id, 'send_back_chore', {
                chore_id: approval.id,
                ...(note ? { note } : {}),
              });
            }}
          >
            ${this.t('today.send_back')}
          </button>
        </div>
      `,
    );
  }

  /** The proof photos, fetched through Home Assistant with the parent's own login. */
  private async showPhotos(approval: Approval) {
    const snapshot = this._update.snapshot;
    if (!snapshot || !this.hass) return;
    this.releasePhotos();
    this.openDialog(
      () => html`
        <h3>${approval.title}</h3>
        ${this._photos.length
          ? this._photos.map((url) => html`<img class="photo" src=${url} alt=${approval.title} />`)
          : html`<p class="muted">${this.t('loading')}</p>`}
        <button type="button" class="btn" @click=${() => this.closeDialog()}>
          ${this.t('close')}
        </button>
      `,
    );
    try {
      for (const photo of approval.photos) {
        const response = await this.hass.fetchWithAuth(
          `/api/taskbandit/${snapshot.entry_id}/photos/${approval.id}/${photo}`,
        );
        if (!response.ok) throw new Error(this.t('action_failed'));
        const url = URL.createObjectURL(await response.blob());
        if (!this._dialog) return URL.revokeObjectURL(url);
        this._photos = [...this._photos, url];
      }
    } catch {
      this.closeDialog();
      this.toast(this.t('action_failed'), true);
    }
  }

  protected closeDialog() {
    super.closeDialog();
    this.releasePhotos();
  }

  private releasePhotos() {
    for (const url of this._photos ?? []) URL.revokeObjectURL(url);
    this._photos = [];
  }
}
