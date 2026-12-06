import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../core/services/i18n.service';
import { BrandMark } from '../brand-mark/brand-mark';

@Component({
  selector: 'app-footer',
  imports: [BrandMark, RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <a class="site-footer__brand" routerLink="/" [attr.aria-label]="t().app.name">
          <app-brand-mark [size]="24" />
          <span>{{ t().app.name }} {{ t().app.accent }}</span>
        </a>

        <p class="site-footer__tagline">{{ t().footer.tagline }}</p>

        <div class="site-footer__meta">
          <span>{{ t().footer.stack }}</span>
          <span class="site-footer__dot" aria-hidden="true">·</span>
          <span>© 2026 {{ t().footer.copyright }}</span>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }

    .site-footer {
      margin-top: 40px;
      border-top: 1px solid var(--color-border);
    }

    .site-footer__inner {
      display: flex;
      align-items: center;
      gap: 14px 24px;
      padding-block: 26px;
      color: var(--color-text-subtle);
      font-size: 11.5px;
    }

    .site-footer__brand {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--color-text-muted);
      font-size: 12px;
      font-weight: 600;
    }

    .site-footer__tagline {
      color: var(--color-text-muted);
    }

    .site-footer__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 7px;
      margin-left: auto;
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.01em;
    }

    .site-footer__dot {
      opacity: 0.55;
    }

    @media (max-width: 860px) {
      .site-footer__inner {
        flex-wrap: wrap;
      }

      .site-footer__tagline {
        order: 3;
        width: 100%;
      }

      .site-footer__meta {
        margin-left: auto;
      }
    }

    @media (max-width: 520px) {
      .site-footer__meta {
        width: 100%;
        margin-left: 0;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
}
