import { UiLanguage } from '../models/ui-language';

const es = {
  meta: {
    title: 'Circle of Fifths Explorer · Teoría musical interactiva',
    description:
      'Explora el círculo de quintas y comprende tonalidades, relaciones, armaduras, escalas y acordes con una experiencia visual e interactiva.',
  },
  app: {
    name: 'Circle of Fifths',
    accent: 'Explorer',
    tagline: 'Teoría musical visual e interactiva',
  },
  skipToContent: 'Saltar al contenido',
  nav: {
    ariaLabel: 'Navegación principal',
    explore: 'Explorar',
    learn: 'Aprender',
  },
  header: {
    language: 'Idioma de la interfaz',
    languageSpanish: 'Español',
    languageEnglish: 'English',
    nomenclature: 'Nomenclatura musical',
    notationLetters: 'Letras (C D E)',
    notationSolfege: 'Solfeo (Do Re Mi)',
    themeToLight: 'Cambiar al tema claro',
    themeToDark: 'Cambiar al tema oscuro',
  },
  footer: {
    tagline: 'Aprende teoría musical experimentando.',
    stack: 'Angular 20 · Signals · PWA',
    copyright: 'Circle of Fifths Explorer',
  },
  common: {
    preview: 'Vista previa',
    comingSoon: 'Próximamente',
    backToExplorer: 'Volver al explorador',
    major: 'mayor',
    minor: 'menor',
    sharps: 'sostenidos',
    flats: 'bemoles',
    noAccidentals: 'Sin alteraciones',
  },
  circle: {
    eyebrow: 'Explorador',
    title: 'Círculo de quintas',
    subtitle: 'Doce tonalidades, sus relaciones y su lógica, en una sola experiencia.',
    previewBadge: 'Vista previa',
    previewCaption: 'Así se verá la información de cada tonalidad.',
    tonic: 'Tónica',
    notes: 'Notas de la escala',
    relations: 'Relaciones',
    dominant: 'Dominante',
    subdominant: 'Subdominante',
    relative: 'Relativa menor',
    signature: 'Armadura',
    scaleFormula: 'Fórmula',
    formulaValue: 'W-W-H-W-W-W-H',
    formulaLegend: 'W = tono · H = semitono',
    hint: 'Cada paso horario añade un sostenido; cada paso antihorario, un bemol.',
    practiceCta: 'Practicar con ejercicios',
  },
  learning: {
    eyebrow: 'Aprender',
    title: 'Practica teoría musical',
    subtitle: 'Ejercicios breves para fijar tonalidades, relaciones y armaduras.',
    previewBadge: 'Vista previa',
    previewTitle: 'Modo aprendizaje',
    previewBody:
      'Encuentra tonalidades, calcula relativas y dominantes, y comprueba cuántas alteraciones tiene cada armadura.',
    sampleLabel: 'Pregunta de ejemplo',
    questionPrefix: '¿Cuál es la relativa menor de',
    questionSuffix: '?',
    sampleCorrect: 'Respuesta correcta',
    explanation: 'La relativa menor comparte la misma armadura que su tonalidad mayor.',
    practiceTitle: 'Qué podrás practicar',
    practiceFind: 'Encontrar una tonalidad en el círculo.',
    practiceRelative: 'Reconocer relativas menores.',
    practiceAccidentals: 'Contar sostenidos y bemoles.',
    practiceDominant: 'Identificar dominantes y subdominantes.',
    back: 'Volver al explorador',
  },
} as const;

type DeepString<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export type Translations = DeepString<typeof es>;

const en: Translations = {
  meta: {
    title: 'Circle of Fifths Explorer · Interactive music theory',
    description:
      'Explore the circle of fifths and understand keys, relationships, key signatures, scales and chords through a visual, interactive experience.',
  },
  app: {
    name: 'Circle of Fifths',
    accent: 'Explorer',
    tagline: 'Visual, interactive music theory',
  },
  skipToContent: 'Skip to content',
  nav: {
    ariaLabel: 'Main navigation',
    explore: 'Explore',
    learn: 'Learn',
  },
  header: {
    language: 'Interface language',
    languageSpanish: 'Español',
    languageEnglish: 'English',
    nomenclature: 'Music notation',
    notationLetters: 'Letters (C D E)',
    notationSolfege: 'Solfege (Do Re Mi)',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
  },
  footer: {
    tagline: 'Learn music theory by experimenting.',
    stack: 'Angular 20 · Signals · PWA',
    copyright: 'Circle of Fifths Explorer',
  },
  common: {
    preview: 'Preview',
    comingSoon: 'Coming soon',
    backToExplorer: 'Back to the explorer',
    major: 'major',
    minor: 'minor',
    sharps: 'sharps',
    flats: 'flats',
    noAccidentals: 'No accidentals',
  },
  circle: {
    eyebrow: 'Explorer',
    title: 'Circle of fifths',
    subtitle: 'Twelve keys, their relationships and their logic, in one experience.',
    previewBadge: 'Preview',
    previewCaption: 'This is how each key’s information will look.',
    tonic: 'Tonic',
    notes: 'Scale notes',
    relations: 'Relationships',
    dominant: 'Dominant',
    subdominant: 'Subdominant',
    relative: 'Relative minor',
    signature: 'Key signature',
    scaleFormula: 'Formula',
    formulaValue: 'W-W-H-W-W-W-H',
    formulaLegend: 'W = whole tone · H = half tone',
    hint: 'Each clockwise step adds a sharp; each counter-clockwise step adds a flat.',
    practiceCta: 'Practice with exercises',
  },
  learning: {
    eyebrow: 'Learn',
    title: 'Practice music theory',
    subtitle: 'Short exercises to reinforce keys, relationships and key signatures.',
    previewBadge: 'Preview',
    previewTitle: 'Learning mode',
    previewBody:
      'Find keys, work out relative minors and dominants, and check how many accidentals each key signature has.',
    sampleLabel: 'Sample question',
    questionPrefix: 'What is the relative minor of',
    questionSuffix: '?',
    sampleCorrect: 'Correct answer',
    explanation: 'The relative minor shares the same key signature as its relative major.',
    practiceTitle: 'What you will practice',
    practiceFind: 'Find a key on the circle.',
    practiceRelative: 'Recognise relative minors.',
    practiceAccidentals: 'Count sharps and flats.',
    practiceDominant: 'Identify dominants and subdominants.',
    back: 'Back to the explorer',
  },
};

export const TRANSLATIONS: Readonly<Record<UiLanguage, Translations>> = { es, en };
