import { Injectable } from '@angular/core';

import { AudioEngine, NoteEvent } from '../interfaces/audio-engine';

/**
 * Default audio provider: keeps the application silent while the audio
 * architecture is in place. Replacing it with a Web Audio implementation
 * requires no changes in components or in the music domain.
 */
@Injectable()
export class SilentAudioEngine implements AudioEngine {
  readonly isAvailable = false;

  playNote(_event: NoteEvent): void {
    // Intentionally silent until the audio module is implemented.
    void _event;
  }

  playChord(_events: readonly NoteEvent[]): void {
    // Intentionally silent until the audio module is implemented.
    void _events;
  }

  stopAll(): void {
    // Nothing to stop.
  }
}
