import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { MusicModule } from '../../../../platform/music-module';
import { Badge } from '../../../../shared/ui/badge/badge';
import { Icon } from '../../../../shared/ui/icon/icon';

@Component({
  selector: 'app-module-card',
  imports: [RouterLink, Badge, Icon],
  template: `
    @if (module().status === 'available') {
      <article class="module-card module-card--available">
        <div class="module-card__top">
          <span class="module-card__icon">
            <app-icon [name]="module().icon" [size]="18" />
          </span>
          <app-badge tone="success">{{ statusLabel() }}</app-badge>
        </div>

        <h4 class="module-card__title">
          <a class="module-card__link" [routerLink]="'/' + module().slug">{{ title() }}</a>
        </h4>
        <p class="module-card__summary">{{ summary() }}</p>

        <span class="module-card__action" aria-hidden="true">
          {{ openLabel() }}
          <app-icon name="arrow-right" [size]="14" />
        </span>
      </article>
    } @else {
      <article class="module-card module-card--planned">
        <div class="module-card__top">
          <span class="module-card__icon">
            <app-icon [name]="module().icon" [size]="18" />
          </span>
          <app-badge tone="neutral">{{ statusLabel() }}</app-badge>
        </div>

        <h4 class="module-card__title">{{ title() }}</h4>
        <p class="module-card__summary">{{ summary() }}</p>
      </article>
    }
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
    }

    .module-card {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 10px;
      height: 100%;
      padding: 18px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background: var(--color-surface);
      transition:
        border-color var(--duration-fast) var(--ease-out),
        background-color var(--duration-fast) var(--ease-out),
        transform var(--duration-fast) var(--ease-out);
    }

    .module-card--available:hover {
      border-color: var(--color-border-strong);
      background: var(--color-surface-raised);
      transform: translateY(-2px);
    }

    .module-card--available:has(.module-card__link:focus-visible) {
      outline: 2px solid var(--color-primary);
      outline-offset: 3px;
    }

    .module-card--planned {
      background: color-mix(in srgb, var(--color-surface) 74%, transparent);
    }

    .module-card__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .module-card__icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: var(--color-surface-raised);
      color: var(--color-primary);
    }

    .module-card--planned .module-card__icon {
      color: var(--color-text-subtle);
    }

    .module-card__title {
      margin-top: 2px;
      font-size: 15px;
      font-weight: 580;
      letter-spacing: -0.02em;
      line-height: 1.25;
    }

    .module-card__link {
      border-radius: var(--radius-xs);
    }

    .module-card__link::after {
      position: absolute;
      inset: 0;
      border-radius: var(--radius-lg);
      content: '';
    }

    .module-card__link:focus-visible {
      outline: none;
    }

    .module-card__summary {
      color: var(--color-text-muted);
      font-size: 12.5px;
      line-height: 1.5;
    }

    .module-card__action {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: auto;
      padding-top: 6px;
      color: var(--color-accent);
      font-size: 11.5px;
      font-weight: 620;
      letter-spacing: 0.01em;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModuleCard {
  readonly module = input.required<MusicModule>();
  readonly title = input.required<string>();
  readonly summary = input.required<string>();
  readonly statusLabel = input.required<string>();
  readonly openLabel = input.required<string>();
}
