import { Progression } from '../models/progression';

export const COMMON_PROGRESSIONS: readonly Progression[] = [
  {
    id: 'one-four-five',
    name: 'I–IV–V',
    degrees: ['I', 'IV', 'V'],
    description: 'La base de innumerables canciones y progresiones tonales.',
  },
  {
    id: 'two-five-one',
    name: 'ii–V–I',
    degrees: ['ii', 'V', 'I'],
    description: 'Una resolución clásica hacia la tónica.',
  },
  {
    id: 'one-five-six-four',
    name: 'I–V–vi–IV',
    degrees: ['I', 'V', 'vi', 'IV'],
    description: 'Una progresión pop muy reconocible.',
  },
  {
    id: 'twelve-bar-blues',
    name: '12 Bar Blues',
    degrees: ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'V'],
    description: 'Estructura de doce compases basada en I, IV y V.',
  },
];
