import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  model,
  QueryList,
  ViewChildren,
} from '@angular/core';

import { CIRCLE_MAJOR_KEYS } from '../../../../core/music/constants/keys';
import { buildMajorScale } from '../../../../core/music/theory/scale-theory';
import { I18nService } from '../../../../core/services/i18n.service';
import { NomenclatureService } from '../../../../core/services/nomenclature.service';
import { Badge } from '../../../../shared/ui/badge/badge';

@Component({
  selector: 'app-interactive-circle',
  imports: [Badge],
  template: `
    <div class="preview">
      <div class="preview__stage" role="group" [attr.aria-label]="ariaLabel()">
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

        <div class="preview__nodes" role="group" [attr.aria-label]="t().circle.title">
          @for (node of nodes(); track node.index) {
            <button
              #keyButton
              type="button"
              class="key-node"
              [class.key-node--active]="node.index === selectedIndex()"
              [class.key-node--hovered]="node.index === hoveredIndex()"
              [class.key-node--dominant]="node.index === dominantIndex()"
              [class.key-node--subdominant]="node.index === subdominantIndex()"
              [class.key-node--relative]="node.index === relativeIndex()"
              [style.left.%]="node.left"
              [style.top.%]="node.top"
              [attr.aria-pressed]="node.index === selectedIndex()"
              [attr.aria-label]="node.ariaLabel"
              (click)="select(node.index)"
              (focus)="hoveredIndex.set(node.index)"
              (blur)="hoveredIndex.set(null)"
              (mouseenter)="hoveredIndex.set(node.index)"
              (mouseleave)="hoveredIndex.set(null)"
              (keydown)="onKeydown($event, node.index)"
            >
              <span class="key-node__major">{{ node.major }}</span>
              {{ ' ' }}
              <span class="key-node__minor">{{ node.minor }}</span>
            </button>
          }
        </div>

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

    .preview__nodes {
      position: absolute;
      inset: 0;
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

    .key-node {
      position: absolute;
      display: grid;
      align-content: center;
      justify-items: center;
      width: 48px;
      min-height: 42px;
      padding: 5px 3px;
      border: 1px solid transparent;
      border-radius: var(--radius-sm);
      background: color-mix(in srgb, var(--color-surface) 65%, transparent);
      color: var(--color-text-muted);
      line-height: 1;
      transform: translate(-50%, -50%);
      transition:
        background-color var(--duration-fast) var(--ease-out),
        border-color var(--duration-fast) var(--ease-out),
        color var(--duration-fast) var(--ease-out),
        box-shadow var(--duration-fast) var(--ease-out),
        transform var(--duration-fast) var(--ease-out);
    }

    .key-node:hover,
    .key-node:focus-visible,
    .key-node--hovered {
      z-index: 3;
      border-color: var(--color-border-strong);
      background: var(--color-surface-raised);
      color: var(--color-text);
      transform: translate(-50%, -50%) scale(1.08);
    }

    .key-node--active {
      z-index: 2;
      border-color: color-mix(in srgb, var(--color-primary) 65%, transparent);
      background: color-mix(in srgb, var(--color-primary) 17%, var(--color-surface));
      color: var(--color-primary-strong);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-primary) 10%, transparent);
    }

    .key-node--dominant {
      border-color: color-mix(in srgb, var(--color-dominant) 42%, transparent);
    }

    .key-node--subdominant {
      border-color: color-mix(in srgb, var(--color-subdominant) 42%, transparent);
    }

    .key-node--relative {
      border-color: color-mix(in srgb, var(--color-relative) 42%, transparent);
    }

    .key-node__major {
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 650;
    }

    .key-node__minor {
      margin-top: 3px;
      color: var(--color-text-subtle);
      font-family: var(--font-mono);
      font-size: 8px;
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
  private readonly i18n = inject(I18nService);
  private readonly nomenclature = inject(NomenclatureService);

  protected readonly t = this.i18n.t;
  readonly selectedIndex = model.required<number>();
  readonly hoveredIndex = model<number | null>(null);
  readonly mode = model.required<string>();
  readonly signature = model.required<string>();
  readonly badge = model.required<string>();
  readonly caption = model.required<string>();
  readonly ariaLabel = model.required<string>();

  @ViewChildren('keyButton') private readonly keyButtons!: QueryList<ElementRef<HTMLButtonElement>>;

  protected readonly tonic = computed(() => {
    const key = CIRCLE_MAJOR_KEYS[this.selectedIndex()];
    return this.nomenclature.name(key.tonic);
  });

  protected readonly nodes = computed(() =>
    CIRCLE_MAJOR_KEYS.map((key, index) => {
      const angle = ((index * 30 - 90) * Math.PI) / 180;
      const relative = buildMajorScale(key).notes[5];
      const major = this.nomenclature.name(key.tonic);
      const minor = `${this.nomenclature.name(relative)}m`;

      return {
        index,
        left: 50 + Math.cos(angle) * 39,
        top: 50 + Math.sin(angle) * 39,
        major,
        minor,
        ariaLabel: `${major} ${minor}, ${major} ${this.t().common.major}, ${this.t().circle.signature}: ${this.signatureLabel(key)}`,
      };
    }),
  );

  protected readonly dominantIndex = computed(() => this.relationIndex(1));
  protected readonly subdominantIndex = computed(() => this.relationIndex(-1));
  protected readonly relativeIndex = computed(() => (this.selectedIndex() + 0) % 12);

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

  protected select(index: number): void {
    this.selectedIndex.set(index);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    if (
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowLeft' &&
      event.key !== 'ArrowUp'
    ) {
      return;
    }

    event.preventDefault();
    const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (index + direction + 12) % 12;
    this.select(nextIndex);
    this.keyButtons.get(nextIndex)?.nativeElement.focus();
  }

  private relationIndex(offset: number): number {
    return (this.selectedIndex() + offset + 12) % 12;
  }

  private signatureLabel(key: (typeof CIRCLE_MAJOR_KEYS)[number]): string {
    const signature = key.signature;
    if (signature.count === 0) {
      return this.t().common.noAccidentals;
    }

    const name =
      signature.count === 1
        ? signature.accidental === 'sharp'
          ? this.t().common.sharp
          : this.t().common.flat
        : signature.accidental === 'sharp'
          ? this.t().common.sharps
          : this.t().common.flats;

    return `${signature.count} ${name}`;
  }
}
