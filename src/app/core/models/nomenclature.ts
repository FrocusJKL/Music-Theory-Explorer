export const NOMENCLATURES = ['letters', 'solfege'] as const;

export type Nomenclature = (typeof NOMENCLATURES)[number];

export function isNomenclature(value: unknown): value is Nomenclature {
  return typeof value === 'string' && (NOMENCLATURES as readonly string[]).includes(value);
}
