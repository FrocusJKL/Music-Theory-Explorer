import { DOCUMENT } from '@angular/common';
import { DestroyRef, effect, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { I18nService } from './i18n.service';

/**
 * Keeps the document title in sync with both the active route and the UI language.
 * Route-level static titles cannot follow the language preference, so the title is
 * derived from the URL and the translated page names instead.
 */
@Injectable({ providedIn: 'root' })
export class PageTitleService {
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly currentUrl = signal(this.router.url);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => this.currentUrl.set(event.urlAfterRedirects));

    effect(() => {
      const translations = this.i18n.t();
      const url = this.currentUrl();

      if (url.startsWith('/circle-of-fifths/practice')) {
        this.document.title = translations.meta.learnTitle;
        return;
      }

      if (url.startsWith('/circle-of-fifths')) {
        this.document.title = translations.meta.exploreTitle;
        return;
      }

      this.document.title = translations.meta.studioTitle;
    });
  }
}
