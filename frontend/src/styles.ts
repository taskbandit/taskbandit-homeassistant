/**
 * The cards take background, text, borders, corners, shadows and font from the
 * Home Assistant theme. TaskBandit's colours only mark things (points, done,
 * overdue), and a theme can change them with the `--taskbandit-*` variables.
 */
import { css } from 'lit';

export const styles = css`
  :host {
    display: block;
    --tb-gold: var(--taskbandit-gold, #ffc94a);
    --tb-mint: var(--taskbandit-mint, #73d9b3);
    --tb-coral: var(--taskbandit-coral, #ff7a6b);
    --tb-sky: var(--taskbandit-sky, #73c7f4);
    /* Text on a brand colour: TaskBandit ink reads well on all of them. */
    --tb-on-accent: var(--taskbandit-on-accent, #243043);
    --tb-radius: min(var(--ha-card-border-radius, 12px), 16px);
    --tb-text: var(--primary-text-color, #212121);
    --tb-muted: var(--secondary-text-color, #727272);
    --tb-line: var(--divider-color, rgba(127, 127, 127, 0.25));
    --tb-soft: color-mix(in srgb, var(--tb-text) 6%, transparent);
  }

  ha-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    container-type: inline-size;
    color: var(--tb-text);
  }

  header {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  h2 {
    margin: 0;
    flex: 1;
    min-width: 0;
    font-size: var(--ha-card-header-font-size, 1.375rem);
    font-family: var(--ha-card-header-font-family, inherit);
    font-weight: 500;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  h3 {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  p {
    margin: 0;
  }

  .muted {
    color: var(--tb-muted);
    font-size: 0.875rem;
  }

  .group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .group-head {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .group-head h3 {
    flex: 1;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: var(--tb-radius);
    background: var(--tb-soft);
  }

  .row.overdue {
    box-shadow: inset 3px 0 0 var(--tb-coral);
  }

  .grow {
    flex: 1;
    min-width: 0;
  }

  .name {
    display: block;
    overflow-wrap: anywhere;
    line-height: 1.35;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 2px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid var(--tb-line);
    font-size: 0.75rem;
    line-height: 1.5;
    white-space: nowrap;
    --mdc-icon-size: 13px;
  }

  .chip.points {
    border-color: transparent;
    background: color-mix(in srgb, var(--tb-gold) 28%, transparent);
  }

  .chip.points ha-icon {
    color: var(--tb-gold);
  }

  .chip.late {
    border-color: transparent;
    background: color-mix(in srgb, var(--tb-coral) 24%, transparent);
  }

  .chip.late ha-icon {
    color: var(--tb-coral);
  }

  .chip.done {
    border-color: transparent;
    background: color-mix(in srgb, var(--tb-mint) 28%, transparent);
  }

  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }

  button:disabled {
    cursor: default;
    opacity: 0.5;
  }

  button:focus-visible,
  a:focus-visible,
  textarea:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 40px;
    padding: 6px 14px;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: transparent;
    text-decoration: none;
    color: inherit;
    --mdc-icon-size: 20px;
  }

  /* Filled buttons keep their colour under the pointer. */
  .btn:not(.primary, .accept):hover:not(:disabled) {
    background: var(--tb-soft);
  }

  .btn.primary {
    border-color: transparent;
    background: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }

  .btn.accept {
    border-color: transparent;
    background: var(--tb-mint);
    color: var(--tb-on-accent);
  }

  .btn.primary:hover:not(:disabled),
  .btn.accept:hover:not(:disabled) {
    filter: brightness(1.05);
  }

  .btn.icon {
    width: 40px;
    padding: 0;
    flex: none;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: flex-end;
  }

  /* The round "done" button of a chore. */
  .check {
    flex: none;
    width: 44px;
    height: 44px;
    margin: -4px 0 -4px -6px;
    padding: 0;
    border: 0;
    background: transparent;
    display: grid;
    place-items: center;
  }

  .check span {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 2px solid var(--tb-muted);
    display: grid;
    place-items: center;
    box-sizing: border-box;
    --mdc-icon-size: 18px;
  }

  .check ha-icon {
    opacity: 0;
  }

  .check:hover:not(:disabled) span {
    border-color: var(--tb-mint);
  }

  .check:hover:not(:disabled) ha-icon {
    opacity: 0.5;
  }

  .check.armed span {
    background: var(--tb-mint);
    border-color: var(--tb-mint);
    color: var(--tb-on-accent);
  }

  .check.armed ha-icon {
    opacity: 1;
  }

  .avatar {
    position: relative;
    flex: none;
    width: var(--size, 32px);
    height: var(--size, 32px);
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--tone, var(--tb-sky));
    color: var(--tb-on-accent);
    font-weight: 700;
    font-size: calc(var(--size, 32px) * 0.42);
  }

  .avatar img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }

  .avatar .presence {
    position: absolute;
    right: -1px;
    bottom: -1px;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    border: 2px solid var(--ha-card-background, var(--card-background-color, #fff));
    background: var(--tb-muted);
  }

  .avatar .presence.home {
    background: var(--tb-mint);
  }

  .bar {
    height: 10px;
    border-radius: 999px;
    background: var(--tb-soft);
    overflow: hidden;
  }

  .bar > div {
    height: 100%;
    border-radius: inherit;
    background: var(--tb-mint);
    transition: width 0.4s ease;
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    text-align: center;
  }

  .empty img {
    width: min(132px, 40cqi);
    height: auto;
  }

  .error {
    padding: 8px 12px;
    border-radius: var(--tb-radius);
    background: color-mix(in srgb, var(--tb-coral) 28%, transparent);
    font-size: 0.875rem;
  }

  .stale {
    font-size: 0.8125rem;
    color: var(--tb-muted);
  }

  dialog {
    width: min(92vw, 420px);
    max-height: 85vh;
    padding: 16px;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: var(
      --ha-dialog-surface-background,
      var(--mdc-theme-surface, var(--card-background-color, #fff))
    );
    color: var(--tb-text);
    box-sizing: border-box;
  }

  dialog::backdrop {
    background: rgba(0, 0, 0, 0.55);
  }

  dialog > div {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  textarea,
  input[type='date'] {
    font: inherit;
    color: inherit;
    background: transparent;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    padding: 8px 10px;
    box-sizing: border-box;
    width: 100%;
    color-scheme: light dark;
  }

  .people {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
    gap: 8px;
  }

  .person {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-height: 96px;
    padding: 12px 8px;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: transparent;
    --size: 48px;
  }

  .person:hover {
    background: var(--tb-soft);
  }

  .steps li button {
    width: 100%;
    min-height: 44px;
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: left;
    padding: 6px 10px;
    border: 1px solid transparent;
    border-radius: var(--tb-radius);
    background: var(--tb-soft);
    --mdc-icon-size: 22px;
  }

  .steps li button.ticked span {
    text-decoration: line-through;
    color: var(--tb-muted);
  }

  .steps li button.ticked ha-icon {
    color: var(--tb-mint);
  }

  .steps li button.current {
    border-color: var(--primary-color, #03a9f4);
  }

  /* Simple view: one chore, big. */
  .hero-title {
    font-size: clamp(1.5rem, 8cqi, 2.25rem);
    font-weight: 600;
    line-height: 1.2;
    text-align: center;
    overflow-wrap: anywhere;
  }

  .center {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .big {
    width: 100%;
    min-height: 64px;
    font-size: 1.25rem;
    font-weight: 600;
    --mdc-icon-size: 28px;
  }

  .rank {
    width: 1.5em;
    flex: none;
    text-align: center;
    font-weight: 700;
    color: var(--tb-muted);
  }

  .score {
    text-align: right;
    flex: none;
    line-height: 1.2;
  }

  .score strong {
    display: block;
    font-size: 1.375rem;
  }

  .score span {
    font-size: 0.75rem;
    color: var(--tb-muted);
  }

  .routines {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr));
    gap: 8px;
  }

  .routine {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    min-height: 92px;
    padding: 12px;
    text-align: left;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: var(--tb-soft);
    --mdc-icon-size: 28px;
  }

  .routine > ha-icon {
    color: var(--primary-color, #03a9f4);
  }

  .routine:hover:not(:disabled) {
    border-color: var(--primary-color, #03a9f4);
  }

  .routine.armed {
    background: color-mix(in srgb, var(--tb-mint) 28%, transparent);
  }

  .photo {
    max-width: 100%;
    max-height: 55vh;
    border-radius: var(--tb-radius);
    align-self: center;
  }

  @container (max-width: 360px) {
    ha-card {
      padding: 12px;
    }

    .hide-narrow {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bar > div {
      transition: none;
    }
  }
`;
