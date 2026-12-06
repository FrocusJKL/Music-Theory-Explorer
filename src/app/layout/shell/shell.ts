import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { I18nService } from '../../core/services/i18n.service';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

@Component({
  selector: 'app-shell',
  imports: [Header, Footer],
  template: `
    <div class="shell">
      <a class="skip-link" href="#main-content">{{ t().skipToContent }}</a>

      <app-header />

      <main id="main-content" class="shell__main" tabindex="-1">
        <ng-content />
      </main>

      <app-footer />
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100dvh;
    }

    .shell {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
    }

    .shell__main {
      flex: 1;
      outline: none;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
}
