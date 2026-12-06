import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-intro',
  template: `
    <div class="page-intro">
      <div class="page-intro__copy">
        <span class="eyebrow">{{ eyebrow() }}</span>
        <h1 class="balance">{{ title() }}</h1>
        <p>{{ subtitle() }}</p>
      </div>

      <div class="page-intro__actions">
        <ng-content />
      </div>
    </div>
  `,
  styles: `
    .page-intro {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 32px;
      padding-block: clamp(28px, 5vw, 56px) clamp(20px, 3vw, 32px);
    }

    .page-intro__copy {
      display: grid;
      gap: 12px;
      max-width: 680px;
    }

    h1 {
      font-size: clamp(2.3rem, 5.2vw, 4rem);
      line-height: 0.97;
      letter-spacing: -0.055em;
      font-weight: 540;
    }

    p {
      max-width: 560px;
      color: var(--color-text-muted);
      font-size: clamp(0.95rem, 1.4vw, 1.05rem);
      line-height: 1.55;
    }

    .page-intro__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      padding-bottom: 4px;
    }

    .page-intro__actions:empty {
      display: none;
    }

    @media (max-width: 760px) {
      .page-intro {
        align-items: flex-start;
        flex-direction: column;
        gap: 20px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageIntro {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
}
