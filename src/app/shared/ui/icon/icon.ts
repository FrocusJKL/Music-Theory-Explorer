import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'sun'
  | 'moon'
  | 'arrow-right'
  | 'sparkles'
  | 'piano'
  | 'check'
  | 'book-open'
  | 'target'
  | 'x'
  | 'rotate-ccw'
  | 'circle'
  | 'layers'
  | 'trending-up'
  | 'move-horizontal'
  | 'ear'
  | 'guitar'
  | 'route'
  | 'help-circle'
  | 'timer'
  | 'activity';

@Component({
  selector: 'app-icon',
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('sun') {
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
          />
        }
        @case ('moon') {
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        }
        @case ('arrow-right') {
          <path d="M5 12h14M13 6l6 6-6 6" />
        }
        @case ('sparkles') {
          <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
          <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        }
        @case ('piano') {
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M8 4v16M12 4v16M16 4v16M8 4v8M12 4v8M16 4v8" />
        }
        @case ('check') {
          <path d="m5 12 4 4L19 6" />
        }
        @case ('book-open') {
          <path
            d="M12 6.5C10.5 5 8 4 4 4v15c4 0 6.5 1 8 2.5 1.5-1.5 4-2.5 8-2.5V4c-4 0-6.5 1-8 2.5Z"
          />
          <path d="M12 6.5v15" />
        }
        @case ('target') {
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
        }
        @case ('x') {
          <path d="M18 6 6 18M6 6l12 12" />
        }
        @case ('rotate-ccw') {
          <path d="M3 3v5h5" />
          <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
        }
        @case ('circle') {
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="3.5" r="1.4" />
          <circle cx="20.5" cy="12" r="1.4" />
          <circle cx="12" cy="20.5" r="1.4" />
          <circle cx="3.5" cy="12" r="1.4" />
          <circle cx="12" cy="12" r="2.2" />
        }
        @case ('layers') {
          <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
          <path d="m3.5 12 8.5 4.5 8.5-4.5" />
          <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
        }
        @case ('trending-up') {
          <path d="m3 17 6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        }
        @case ('move-horizontal') {
          <path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" />
        }
        @case ('ear') {
          <path d="M6 8a6 6 0 1 1 10.3 4.2c-1.3 1.3-2.3 2.1-2.3 4.3a3 3 0 0 1-5.2 2" />
          <path d="M9 8a3 3 0 0 1 5.5-1.6" />
        }
        @case ('guitar') {
          <path d="M14.5 9.5 21 3" />
          <path d="M17 3h4v4" />
          <path
            d="M13 11c1.7 1.7 1.7 4.3 0 6l-1.2 1.2a3 3 0 0 1-4.2 0l-2.8-2.8a3 3 0 0 1 0-4.2L6 10c1.7-1.7 4.3-1.7 6 0l1 1Z"
          />
          <circle cx="9" cy="15" r="1.4" />
        }
        @case ('route') {
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.5 6H14a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h6.5" />
        }
        @case ('help-circle') {
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.1 1-1.1 1.7v.5" />
          <path d="M12 17h.01" />
        }
        @case ('timer') {
          <circle cx="12" cy="13.5" r="7.5" />
          <path d="M12 9.5v4l2.5 1.5M9 2h6M12 2v2" />
        }
        @case ('activity') {
          <path d="M3 12h4l2.5-7 5 14 2.5-7h4" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      line-height: 0;
    }

    svg {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(18);
}
