import { MODULE_CATEGORIES, MusicModule } from './music-module';
import { AVAILABLE_MODULES, MODULE_ROUTES, MUSIC_MODULES } from './module-registry';

function ids(modules: readonly MusicModule[]): string[] {
  return modules.map((module) => module.id);
}

describe('music module registry', () => {
  it('defines the complete planned catalog once', () => {
    expect(MUSIC_MODULES).toHaveLength(12);
    expect(new Set(ids(MUSIC_MODULES)).size).toBe(MUSIC_MODULES.length);
    expect(new Set(MUSIC_MODULES.map((module) => module.slug)).size).toBe(MUSIC_MODULES.length);
  });

  it('exposes only implemented modules as available', () => {
    expect(AVAILABLE_MODULES.map((module) => module.id)).toEqual(['circle-of-fifths']);
    expect(AVAILABLE_MODULES.every((module) => typeof module.loadRoutes === 'function')).toBe(true);
  });

  it('keeps planned modules free of routes and loaders', () => {
    const planned = MUSIC_MODULES.filter((module) => module.status === 'planned');

    expect(planned.length).toBe(11);
    expect(planned.every((module) => !('loadRoutes' in module))).toBe(true);
  });

  it('derives one route per available module', () => {
    expect(MODULE_ROUTES.map((route) => route.path)).toEqual(
      AVAILABLE_MODULES.map((module) => module.slug),
    );
  });

  it('uses known categories and ordered metadata', () => {
    for (const module of MUSIC_MODULES) {
      expect(MODULE_CATEGORIES).toContain(module.category);
      expect(module.icon.length).toBeGreaterThan(0);
    }

    const orders = MUSIC_MODULES.map((module) => module.order);
    expect([...orders].sort((left, right) => left - right)).toEqual(orders);
  });
});
