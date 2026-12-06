import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Badge } from '../../../../shared/ui/badge/badge';

@Component({
  selector: 'app-circle-preview',
  imports: [Badge],
  template: `
    <div class="preview">
      <div class="preview__stage" role="img" [attr.aria-label]="ariaLabel()">
        <app-badge class="preview__badge" tone="accent">{{ badge() }}</app-badge>

        <svg class="preview__canvas" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
          <circle class="orbit" cx="200" cy="200" r="156" />
          <circle class="orbit orbit--inner" cx="200" cy="200" r="112" />

          @for (tick of ticks(); track tick.index) {
            <line
              class="tick"
              [attr.x1]="tick.x1"
              [attr.y1]="tick.y1"
              [attr.x2]="tick.x2"
              [attr.y2]="tick.y2"
            />
          }

          @for (dot of innerDots(); track dot.index) {
            <circle class="dot dot--inner" [attr.cx]="dot.x" [attr.cy]="dot.y" r="2.1" />
          }

          @for (dot of dots(); track dot.index) {
            <circle
              class="dot"
              [class.dot--active]="dot.index === 0"
              [attr.cx]="dot.x"
              [attr.cy]="dot.y"
              [attr.r]="dot.index === 0 ? 8 : 4.5"
            />
          }

          <line class="pointer" x1="200" y1="44" x2="200" y2="76" />
        </svg>

        <div class="preview__center" aria-hidden="true">
          <span class="preview__mode">{{ mode() }}</span>
          <span class="preview__tonic">{{ tonic() }}</span>
          <span class="preview__signature">{{ signature() }}</span>
        </div>
      </div>

      <p class="preview__caption">{{ caption() }}</p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .preview {
      display: grid;
      gap: 14px;
    }

    .preview__stage {
      position: relative;
      display: grid;
      align-items: center;
      justify-items: center;
      width: min(100%, 500px);
      margin-inline: auto;
      aspect-ratio: 1;
      isolation: isolate;
      animation: stage-in 700ms var(--ease-out) both;
    }

    .preview__stage::before {
      position: absolute;
      z-index: -1;
      width: 72%;
      aspect-ratio: 1;
      border-radius: 50%;
      background: radial-gradient(
        circle,
        color-mix(in srgb, var(--color-primary) 17%, transparent) 0%,
        transparent 68%
      );
      content: '';
      filter: blur(6px);
    }

    .preview__canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }

    .preview__badge {
      position: absolute;
      top: 3%;
      left: 3%;
      z-index: 2;
    }

    .orbit {
      fill: none;
      stroke: var(--color-border);
      stroke-width: 1;
    }

    .orbit--inner {
      stroke-dasharray: 2 6;
      opacity: 0.8;
    }

    .tick {
      stroke: var(--color-border-strong);
      stroke-width: 1;
      opacity: 0.45;
    }

    .dot {
      fill: var(--color-text-subtle);
      opacity: 0.6;
    }

    .dot--inner {
      fill: var(--color-text-subtle);
      opacity: 0.28;
    }

    .dot--active {
      fill: var(--color-primary);
      opacity: 1;
      filter: drop-shadow(0 0 10px color-mix(in srgb, var(--color-primary) 80%, transparent));
    }

    .pointer {
      stroke: color-mix(in srgb, var(--color-primary) 55%, transparent);
      stroke-width: 1;
      stroke-dasharray: 3 4;
    }

    .preview__center {
      display: grid;
      justify-items: center;
      gap: 2px;
      padding: 30px;
      text-align: center;
    }

    .preview__mode {
      color: var(--color-text-subtle);
      font-size: 10px;
      font-weight: 650;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }

    .preview__tonic {
      color: var(--color-text);
      font-size: clamp(4.2rem, 11vw, 6.5rem);
      font-weight: 480;
      letter-spacing: -0.075em;
      line-height: 0.95;
    }

    .preview__signature {
      margin-top: 4px;
      padding: 4px 10px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-full);
      background: color-mix(in srgb, var(--color-surface) 88%, transparent);
      color: var(--color-text-muted);
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.02em;
    }

    .preview__caption {
      margin-inline: auto;
      max-width: 360px;
      color: var(--color-text-subtle);
      font-size: 11.5px;
      line-height: 1.5;
      text-align: center;
    }

    @keyframes stage-in {
      from {
        opacity: 0;
        transform: scale(0.96);
      }

      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CirclePreview {
  readonly tonic = input.required<string>();
  readonly mode = input.required<string>();
  readonly signature = input.required<string>();
  readonly badge = input.required<string>();
  readonly caption = input.required<string>();
  readonly ariaLabel = input.required<string>();

  protected readonly dots = computed(() => this.positions(156));
  protected readonly innerDots = computed(() => this.positions(112));

  protected readonly ticks = computed(() =>
    Array.from({ length: 12 }, (_, index) => {
      const angle = ((index * 30 - 90) * Math.PI) / 180;
      const inner = 174;
      const outer = 184;

      return {
        index,
        x1: (200 + Math.cos(angle) * inner).toFixed(3),
        y1: (200 + Math.sin(angle) * inner).toFixed(3),
        x2: (200 + Math.cos(angle) * outer).toFixed(3),
        y2: (200 + Math.sin(angle) * outer).toFixed(3),
      };
    }),
  );

  private positions(radius: number): { index: number; x: string; y: string }[] {
    return Array.from({ length: 12 }, (_, index) => {
      const angle = ((index * 30 - 90) * Math.PI) / 180;

      return {
        index,
        x: (200 + Math.cos(angle) * radius).toFixed(3),
        y: (200 + Math.sin(angle) * radius).toFixed(3),
      };
    });
  }
}
