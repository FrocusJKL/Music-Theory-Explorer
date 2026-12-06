import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle class="orbit" cx="20" cy="20" r="13.5" />
      @for (dot of dots(); track dot.index) {
        <circle
          class="dot"
          [class.dot--active]="dot.index === 0"
          [attr.cx]="dot.x"
          [attr.cy]="dot.y"
          [attr.r]="dot.index === 0 ? 2.1 : 1.35"
        />
      }
      <circle class="core" cx="20" cy="20" r="4.6" />
      <circle class="core-dot" cx="20" cy="20" r="1.15" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: 0 0 auto;
      line-height: 0;
    }

    svg {
      display: block;
    }

    .orbit {
      stroke: var(--color-border-strong);
      stroke-width: 1;
    }

    .dot {
      fill: var(--color-text-subtle);
    }

    .dot--active {
      fill: var(--color-primary);
      filter: drop-shadow(0 0 4px color-mix(in srgb, var(--color-primary) 70%, transparent));
    }

    .core {
      fill: var(--color-surface);
      stroke: var(--color-border-strong);
      stroke-width: 1;
    }

    .core-dot {
      fill: var(--color-accent);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandMark {
  readonly size = input(32);

  protected readonly dots = computed(() =>
    Array.from({ length: 12 }, (_, index) => {
      const angle = ((index * 30 - 90) * Math.PI) / 180;

      return {
        index,
        x: (20 + Math.cos(angle) * 13.5).toFixed(3),
        y: (20 + Math.sin(angle) * 13.5).toFixed(3),
      };
    }),
  );
}
