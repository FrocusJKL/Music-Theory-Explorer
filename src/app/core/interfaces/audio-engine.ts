import type { NoteName } from '../music/models/note-name';

export interface NoteEvent {
  readonly note: NoteName;
  readonly midi?: number;
  readonly velocity?: number;
}

/**
 * Port for a future Web Audio / MIDI implementation.
 * The UI and the domain never depend on a concrete audio provider.
 */
export interface AudioEngine {
  readonly isAvailable: boolean;
  playNote(event: NoteEvent): void;
  playChord(events: readonly NoteEvent[]): void;
  stopAll(): void;
}
