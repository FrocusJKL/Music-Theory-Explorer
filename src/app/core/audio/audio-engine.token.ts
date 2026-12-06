import { InjectionToken } from '@angular/core';

import { AudioEngine } from '../interfaces/audio-engine';

export const AUDIO_ENGINE = new InjectionToken<AudioEngine>('AUDIO_ENGINE');
