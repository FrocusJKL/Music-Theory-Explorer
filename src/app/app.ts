import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { PageTitleService } from './core/services/page-title.service';
import { ThemeService } from './core/services/theme.service';
import { Shell } from './layout/shell/shell';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Shell],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Instantiating the services activates their reactive document effects.
  constructor() {
    inject(ThemeService);
    inject(PageTitleService);
  }
}
