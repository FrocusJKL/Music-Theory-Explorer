import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

export interface SegmentedOption {
  readonly value: string;
  readonly label: string;
  readonly ariaLabel?: string;
}

@Component({
  selector: 'app-segmented-control',
  template: `
    <div class="segmented" role="group" [attr.aria-label]="ariaLabel()">
      @for (option of options(); track option.value) {
        <button
          type="button"
          class="segmented__option"
          [class.is-active]="option.value === value()"
          [attr.aria-pressed]="option.value === value()"
          [attr.aria-label]="optionLabel(option)"
          [attr.title]="optionLabel(option)"
          (click)="select(option.value)"
        >
          {{ option.label }}
        </button>
      }
    </div>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    .segmented {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 3px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-full);
      background: color-mix(in srgb, var(--color-surface) 88%, transparent);
    }

    .segmented__option {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 30px;
      height: 26px;
      padding: 0 9px;
      border: 0;
      border-radius: var(--radius-full);
      background: transparent;
      color: var(--color-text-muted);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.02em;
      line-height: 1;
      transition:
        background-color var(--duration-fast) var(--ease-out),
        color var(--duration-fast) var(--ease-out),
        box-shadow var(--duration-fast) var(--ease-out);
    }

    .segmented__option:hover:not(.is-active) {
      color: var(--color-text);
      background: color-mix(in srgb, var(--color-surface-hover) 70%, transparent);
    }

    .segmented__option.is-active {
      background: var(--color-surface-raised);
      color: var(--color-text);
      box-shadow: 0 1px 2px rgb(0 0 0 / 18%);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SegmentedControl {
  readonly options = input.required<readonly SegmentedOption[]>();
  readonly value = model.required<string>();
  readonly ariaLabel = input.required<string>();

  protected optionLabel(option: SegmentedOption): string {
    return option.ariaLabel ? `${option.ariaLabel} ${option.label}` : option.label;
  }

  protected select(value: string): void {
    this.value.set(value);
  }
}
