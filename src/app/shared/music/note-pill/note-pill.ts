import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type NotePillTone = 'default' | 'tonic' | 'muted' | 'success';

@Component({
  selector: 'app-note-pill',
  template: `
    <span class="note-pill__label">{{ label() }}</span>
    @if (degree()) {
      <span class="note-pill__degree">{{ degree() }}</span>
    }
  `,
  host: {
    class: 'note-pill',
    '[class.note-pill--tonic]': "tone() === 'tonic'",
    '[class.note-pill--muted]': "tone() === 'muted'",
    '[class.note-pill--success]': "tone() === 'success'",
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 38px;
      min-height: 34px;
      padding: 6px 10px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: color-mix(in srgb, var(--color-surface-raised) 70%, transparent);
      color: var(--color-text);
      font-family: var(--font-mono);
      font-size: 13px;
      font-weight: 550;
      font-variant-numeric: tabular-nums;
      line-height: 1;
      transition:
        transform var(--duration-fast) var(--ease-out),
        border-color var(--duration-fast) var(--ease-out),
        background-color var(--duration-fast) var(--ease-out);
    }

    :host(.note-pill--tonic) {
      border-color: color-mix(in srgb, var(--color-primary) 48%, transparent);
      background: color-mix(in srgb, var(--color-primary) 13%, var(--color-surface));
      color: var(--color-primary-strong);
    }

    :host(.note-pill--muted) {
      color: var(--color-text-muted);
      background: transparent;
    }

    :host(.note-pill--success) {
      border-color: color-mix(in srgb, var(--color-success) 48%, transparent);
      background: color-mix(in srgb, var(--color-success) 12%, var(--color-surface));
      color: var(--color-success);
    }

    .note-pill__degree {
      color: var(--color-text-subtle);
      font-size: 9.5px;
      font-weight: 600;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotePill {
  readonly label = input.required<string>();
  readonly tone = input<NotePillTone>('default');
  readonly degree = input<string | null>(null);
}
