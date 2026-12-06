import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { I18nService } from '../../core/services/i18n.service';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { UpdateBanner } from '../update-banner/update-banner';

@Component({
  selector: 'app-shell',
  imports: [Header, Footer, UpdateBanner],
  template: `
    <div class="shell">
      <a class="skip-link" href="#main-content">{{ t().skipToContent }}</a>

      <app-header />

      <main #mainContent id="main-content" class="shell__main" tabindex="-1">
        <ng-content />
      </main>

      <app-footer />

      <app-update-banner />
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
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly mainContent = viewChild<ElementRef<HTMLElement>>('mainContent');
  private hasNavigated = false;

  protected readonly t = this.i18n.t;

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        if (!this.hasNavigated) {
          this.hasNavigated = true;
          return;
        }

        // Move keyboard and screen-reader focus to the new page without stealing
        // the first tab stop (the skip link) on the initial load.
        this.mainContent()?.nativeElement.focus({ preventScroll: true });
        this.document.defaultView?.scrollTo({ top: 0, behavior: 'instant' });
      });
  }
}
