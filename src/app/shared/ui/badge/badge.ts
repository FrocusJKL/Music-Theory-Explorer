import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BadgeTone = 'neutral' | 'accent' | 'info' | 'success';

@Component({
  selector: 'app-badge',
  template: `<ng-content />`,
  host: {
    class: 'badge',
    '[class.badge--neutral]': "tone() === 'neutral'",
    '[class.badge--accent]': "tone() === 'accent'",
    '[class.badge--info]': "tone() === 'info'",
    '[class.badge--success]': "tone() === 'success'",
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: fit-content;
      min-height: 22px;
      padding: 3px 9px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-full);
      background: var(--color-surface);
      color: var(--color-text-muted);
      font-size: 10.5px;
      font-weight: 650;
      letter-spacing: 0.08em;
      line-height: 1.2;
      text-transform: uppercase;
      white-space: nowrap;
    }

    :host(.badge--accent) {
      border-color: color-mix(in srgb, var(--color-accent) 30%, transparent);
      background: color-mix(in srgb, var(--color-accent) 9%, var(--color-surface));
      color: var(--color-accent);
    }

    :host(.badge--info) {
      border-color: color-mix(in srgb, var(--color-primary) 30%, transparent);
      background: color-mix(in srgb, var(--color-primary) 9%, var(--color-surface));
      color: var(--color-primary-strong);
    }

    :host(.badge--success) {
      border-color: color-mix(in srgb, var(--color-success) 30%, transparent);
      background: color-mix(in srgb, var(--color-success) 9%, var(--color-surface));
      color: var(--color-success);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Badge {
  readonly tone = input<BadgeTone>('neutral');
}
