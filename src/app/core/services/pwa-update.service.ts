import { DOCUMENT } from '@angular/common';
import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs';

/**
 * Exposes service-worker update state to the shell without coupling UI code to
 * the Angular service-worker API. The service is a no-op outside production.
 */
@Injectable({ providedIn: 'root' })
export class PwaUpdateService {
  private readonly swUpdate = inject(SwUpdate, { optional: true });
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly updateReadyState = signal(false);
  private readonly unrecoverableState = signal(false);

  readonly updateReady = this.updateReadyState.asReadonly();
  readonly unrecoverable = this.unrecoverableState.asReadonly();

  constructor() {
    const swUpdate = this.swUpdate;
    if (!swUpdate?.isEnabled) {
      return;
    }

    swUpdate.versionUpdates
      .pipe(
        filter((event): event is VersionReadyEvent => event.type === 'VERSION_READY'),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.updateReadyState.set(true));

    swUpdate.unrecoverable.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateReadyState.set(false);
      this.unrecoverableState.set(true);
    });

    void swUpdate.checkForUpdate().catch(() => undefined);
  }

  async activate(): Promise<void> {
    if (this.swUpdate?.isEnabled) {
      await this.swUpdate.activateUpdate();
    }

    this.document.defaultView?.location.reload();
  }
}
