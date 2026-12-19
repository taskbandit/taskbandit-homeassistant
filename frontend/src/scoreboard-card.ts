/** The leaderboard, the shared goal, and each child's rewards. */
import { html, nothing, type TemplateResult } from 'lit';
import { TaskBanditCard, mascot } from './base';
import { bookedBy, dayFrom, redeemableChildren, standings, type Standing } from './logic';
import type { Goal, Member, Reward, Snapshot } from './types';

export class ScoreboardCard extends TaskBanditCard {
  static properties = {
    ...TaskBanditCard.properties,
    _asking: { state: true },
    _day: { state: true },
  };

  /** The reward waiting for "yes, spend the points". */
  declare private _asking: string | null;
  /** The day picked for a daily reward. */
  declare private _day: string;

  constructor() {
    super();
    this._asking = null;
    this._day = dayFrom(0);
  }

  getCardSize() {
    const state = this._update.snapshot?.state;
    return state ? 2 + Object.keys(state.members).length : 4;
  }

  protected renderCard(snapshot: Snapshot): TemplateResult {
    const { state } = snapshot;
    const rows = standings(state, this.config.children_only === true);
    const redeemers = new Set(
      this.config.show_rewards !== false
        ? redeemableChildren(snapshot).map((child) => child.id)
        : [],
    );
    return html`
      <header>
        <h2>${this.config.title || this.t('score.title')}</h2>
        ${state.leaderboard_reset
          ? html`<span class="chip">${this.t(`score.${state.leaderboard_reset}`)}</span>`
          : nothing}
      </header>
      ${rows.length
        ? html`<ul>
            ${rows.map((row) => this.renderRow(snapshot, row, redeemers.has(row.member.id)))}
          </ul>`
        : html`<p class="muted">${this.t('score.empty')}</p>`}
      ${this.config.show_goal !== false && state.goal ? this.renderGoal(state.goal) : nothing}
    `;
  }

  private renderRow(snapshot: Snapshot, row: Standing, canRedeem: boolean) {
    const { member, rank, score } = row;
    const toSpend = member.role === 'child' && snapshot.state.rewards && member.points !== score;
    return html`<li class="row">
      <span class="rank">${rank}</span>
      ${this.avatar(snapshot, member, true)}
      <div class="grow">
        <span class="name">${member.display_name}</span>
        <span class="chips">
          ${member.streak
            ? html`<span class="chip points"
                ><ha-icon icon="mdi:fire"></ha-icon>${this.t('score.streak', {
                  n: member.streak,
                })}</span
              >`
            : nothing}
          ${member.overdue_chores
            ? html`<span class="chip late"
                >${this.t('score.overdue', { n: member.overdue_chores })}</span
              >`
            : nothing}
          ${member.open_chores
            ? html`<span class="chip hide-narrow"
                >${this.t('score.open', { n: member.open_chores })}</span
              >`
            : nothing}
          ${toSpend
            ? html`<span class="chip">${this.t('score.to_spend', { n: member.points })}</span>`
            : nothing}
        </span>
      </div>
      <div class="score" title=${this.t('points', { n: score })}>
        <strong>${score}</strong>
        <span>${this.t('points', { n: '' }).trim()}</span>
      </div>
      ${canRedeem
        ? html`<button
            type="button"
            class="btn icon"
            aria-label=${this.t('rewards.button', { name: member.display_name })}
            title=${this.t('rewards.button', { name: member.display_name })}
            @click=${() => this.showRewards(member)}
          >
            <ha-icon icon="mdi:gift-outline"></ha-icon>
          </button>`
        : nothing}
    </li>`;
  }

  private renderGoal(goal: Goal) {
    const share = Math.max(0, Math.min(1, goal.progress));
    const left = goal.target_points - goal.points;
    return html`<section class="group">
      <div class="group-head">
        <h3>${goal.title || this.t('score.goal')}</h3>
        <span class="muted"
          >${left > 0 ? this.t('score.to_go', { n: left }) : this.t('score.reached')}</span
        >
      </div>
      <div
        class="bar"
        role="progressbar"
        aria-label=${goal.title || this.t('score.goal')}
        aria-valuemin="0"
        aria-valuemax=${goal.target_points}
        aria-valuenow=${Math.min(goal.points, goal.target_points)}
      >
        <div style="width: ${share * 100}%"></div>
      </div>
      <p class="muted">
        ${this.t('score.goal_points', { current: goal.points, target: goal.target_points })}
      </p>
    </section>`;
  }

  // ── Rewards ────────────────────────────────────────────────────────────

  private showRewards(member: Member) {
    this._asking = null;
    this._day = dayFrom(0);
    this.openDialog((snapshot) => this.renderRewards(snapshot, member.id));
  }

  private renderRewards(snapshot: Snapshot, memberId: string): TemplateResult {
    const member = snapshot.state.members[memberId];
    const rewards = snapshot.state.rewards;
    if (!member || !rewards) return html`<p class="muted">${this.t('rewards.empty')}</p>`;
    const waiting = rewards.requests.filter((request) => request.member_id === member.id);
    return html`
      <div class="group-head">
        ${this.avatar(snapshot, member)}
        <h3>${this.t('rewards.title', { name: member.display_name })}</h3>
        <span class="chip points"
          ><ha-icon icon="mdi:star"></ha-icon>${this.t('points', { n: member.points })}</span
        >
      </div>
      ${this._error ? html`<p class="error" role="alert">${this._error}</p>` : nothing}
      ${waiting.map(
        (request) =>
          html`<p class="muted">${this.t('rewards.waiting', { title: request.title })}</p>`,
      )}
      ${rewards.items.length
        ? html`<ul>
            ${rewards.items.map((reward) => this.renderReward(snapshot, member, reward))}
          </ul>`
        : html`<div class="empty">
            ${this.config.mascot !== false
              ? html`<img src=${mascot('thinking')} alt="" />`
              : nothing}
            <p>${this.t('rewards.empty')}</p>
          </div>`}
      ${rewards.requires_approval
        ? html`<p class="muted">${this.t('rewards.needs_parent')}</p>`
        : nothing}
      <button type="button" class="btn" @click=${() => this.closeDialog()}>
        ${this.t('close')}
      </button>
    `;
  }

  private renderReward(snapshot: Snapshot, member: Member, reward: Reward) {
    const missing = reward.cost - member.points;
    const asking = this._asking === reward.id;
    const taken = reward.daily ? bookedBy(reward, this._day) : null;
    return html`<li class="row" style="flex-wrap: wrap">
      <div class="grow" style="flex-basis: 150px">
        <span class="name">${reward.title}</span>
        ${reward.description ? html`<p class="muted">${reward.description}</p>` : nothing}
        <span class="chips">
          <span class="chip points"
            ><ha-icon icon="mdi:star"></ha-icon>${this.t('points_short', { n: reward.cost })}</span
          >
          ${missing > 0
            ? html`<span class="chip">${this.t('rewards.need_more', { n: missing })}</span>`
            : nothing}
        </span>
      </div>
      ${asking
        ? nothing
        : html`<button
            type="button"
            class="btn"
            ?disabled=${missing > 0 || this._busy === reward.id}
            @click=${() => {
              this._asking = reward.id;
              this._day = dayFrom(0);
            }}
          >
            ${this.t('rewards.redeem')}
          </button>`}
      ${asking ? this.renderConfirm(snapshot, member, reward, taken) : nothing}
    </li>`;
  }

  private renderConfirm(
    snapshot: Snapshot,
    member: Member,
    reward: Reward,
    takenBy: string | null,
  ) {
    return html`<div class="group" style="flex-basis: 100%">
      <p>
        ${this.t('rewards.confirm', {
          cost: reward.cost,
          name: member.display_name,
          title: reward.title,
        })}
      </p>
      ${reward.daily
        ? html`<span class="muted">${this.t('rewards.pick_day')}</span>
            <div class="actions" style="justify-content: flex-start">
              ${[0, 1].map((offset) => {
                const day = dayFrom(offset);
                return html`<button
                  type="button"
                  class="btn ${this._day === day ? 'primary' : ''}"
                  aria-pressed=${this._day === day}
                  @click=${() => (this._day = day)}
                >
                  ${this.t(offset ? 'rewards.tomorrow' : 'rewards.today')}
                </button>`;
              })}
            </div>
            <input
              type="date"
              aria-label=${this.t('rewards.pick_day')}
              min=${dayFrom(0)}
              .value=${this._day}
              @change=${(event: Event) => {
                const value = (event.target as HTMLInputElement).value;
                if (value) this._day = value;
              }}
            />
            ${takenBy
              ? html`<p class="chip late">
                  ${this.t('rewards.booked', { name: this.memberName(snapshot, takenBy) })}
                </p>`
              : nothing}`
        : nothing}
      <div class="actions">
        <button type="button" class="btn" @click=${() => (this._asking = null)}>
          ${this.t('cancel')}
        </button>
        <button
          type="button"
          class="btn accept"
          ?disabled=${Boolean(takenBy) || this._busy === reward.id}
          @click=${() => this.redeem(member, reward)}
        >
          <ha-icon icon="mdi:gift-outline"></ha-icon>${this.t('rewards.redeem')}
        </button>
      </div>
    </div>`;
  }

  private async redeem(member: Member, reward: Reward) {
    const result = await this.call(reward.id, 'redeem_reward', {
      reward_id: reward.id,
      member_id: member.id,
      ...(reward.daily ? { date: this._day } : {}),
    });
    this._asking = null;
    if (result) this.closeDialog();
  }
}
