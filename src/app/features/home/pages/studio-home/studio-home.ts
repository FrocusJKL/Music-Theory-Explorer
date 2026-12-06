import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../../core/services/i18n.service';
import { AVAILABLE_MODULES, MUSIC_MODULES } from '../../../../platform/module-registry';
import { MODULE_CATEGORIES, ModuleCategory, MusicModule } from '../../../../platform/music-module';
import { Badge } from '../../../../shared/ui/badge/badge';
import { ButtonDirective } from '../../../../shared/ui/button/button.directive';
import { Icon } from '../../../../shared/ui/icon/icon';
import { PageIntro } from '../../../../shared/ui/page-intro/page-intro';
import { ModuleCard } from '../../components/module-card/module-card';

interface ModuleCardView {
  readonly module: MusicModule;
  readonly title: string;
  readonly summary: string;
}

interface ModuleGroup {
  readonly id: ModuleCategory;
  readonly label: string;
  readonly modules: readonly ModuleCardView[];
}

@Component({
  selector: 'app-studio-home',
  imports: [RouterLink, Badge, ButtonDirective, Icon, PageIntro, ModuleCard],
  templateUrl: './studio-home.html',
  styleUrl: './studio-home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioHome {
  private readonly i18n = inject(I18nService);

  protected readonly t = this.i18n.t;
  protected readonly moduleCount = MUSIC_MODULES.length;
  protected readonly featured = computed(() => AVAILABLE_MODULES[0]);

  protected readonly groups = computed<readonly ModuleGroup[]>(() => {
    const t = this.t();

    return MODULE_CATEGORIES.map((category) => ({
      id: category,
      label: t.studio.categories[category],
      modules: MUSIC_MODULES.filter((module) => module.category === category).map((module) => ({
        module,
        title: t.modules[module.id].title,
        summary: t.modules[module.id].summary,
      })),
    })).filter((group) => group.modules.length > 0);
  });

  protected statusLabel(module: MusicModule): string {
    return module.status === 'available' ? this.t().studio.available : this.t().studio.planned;
  }
}
