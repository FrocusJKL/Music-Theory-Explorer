import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { I18nService } from '../../core/services/i18n.service';
import { PwaUpdateService } from '../../core/services/pwa-update.service';
import { ButtonDirective } from '../../shared/ui/button/button.directive';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  selector: 'app-update-banner',
  imports: [ButtonDirective, Icon],
  template: `
    @if (visible()) {
      <div class="update-banner">
        <app-icon name="sparkles" [size]="16" />
        <span class="update-banner__message" role="status" aria-live="polite">{{ message() }}</span>
        <button type="button" appButton variant="primary" size="sm" (click)="activate()">
          {{ t().pwa.reload }}
        </button>
      </div>
    }
  `,
  styles: `
    :host {
      display: contents;
    }

    .update-banner {
      position: fixed;
      z-index: 60;
      bottom: 18px;
      left: 50%;
      display: flex;
      align-items: center;
      gap: 10px;
      width: min(calc(100% - 28px), 560px);
      padding: 10px 12px 10px 16px;
      border: 1px solid var(--color-border-strong);
      border-radius: var(--radius-sm);
      background: var(--color-surface-raised);
      box-shadow: 0 16px 48px rgb(0 0 0 / 32%);
      color: var(--color-text);
      font-size: 12px;
      transform: translateX(-50%);
      animation: banner-in 220ms var(--ease-out) both;
    }

    app-icon {
      flex: 0 0 auto;
      color: var(--color-accent);
    }

    .update-banner__message {
      flex: 1 1 auto;
      line-height: 1.4;
    }

    .update-banner button {
      flex: 0 0 auto;
    }

    @keyframes banner-in {
      from {
        opacity: 0;
        transform: translate(-50%, 8px);
      }

      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UpdateBanner {
  private readonly i18n = inject(I18nService);
  protected readonly pwa = inject(PwaUpdateService);
  protected readonly t = this.i18n.t;

  protected readonly visible = computed(() => this.pwa.updateReady() || this.pwa.unrecoverable());

  protected readonly message = computed(() =>
    this.pwa.unrecoverable() ? this.t().pwa.unrecoverable : this.t().pwa.updateAvailable,
  );

  protected activate(): void {
    void this.pwa.activate();
  }
}
