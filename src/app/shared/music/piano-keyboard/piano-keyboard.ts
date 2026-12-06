import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';

import { Accidental, noteName } from '../../../core/music/models/note-name';
import { I18nService } from '../../../core/services/i18n.service';
import { NomenclatureService } from '../../../core/services/nomenclature.service';

interface PianoKey {
  readonly id: string;
  readonly pitchClass: number;
  readonly octave: number;
  readonly note: ReturnType<typeof noteName>;
  readonly label: string;
  readonly left: number;
}

const WHITE_LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
const BLACK_KEYS: readonly { readonly pitchClass: number; readonly whiteOffset: number }[] = [
  { pitchClass: 1, whiteOffset: 0.7 },
  { pitchClass: 3, whiteOffset: 1.7 },
  { pitchClass: 6, whiteOffset: 3.7 },
  { pitchClass: 8, whiteOffset: 4.7 },
  { pitchClass: 10, whiteOffset: 5.7 },
];

@Component({
  selector: 'app-piano-keyboard',
  template: `
    <section class="piano" [attr.aria-label]="ariaLabel()">
      <div class="piano__header">
        <div>
          <span class="eyebrow">{{ eyebrow() }}</span>
          <h3>{{ title() }}</h3>
        </div>
        <span class="piano__hint">{{ hint() }}</span>
      </div>

      <div class="piano__scroll">
        <div class="keyboard" role="group" [attr.aria-label]="ariaLabel()">
          <div class="keyboard__whites">
            @for (key of whiteKeys(); track key.id) {
              <button
                type="button"
                class="piano-key piano-key--white"
                [class.piano-key--highlighted]="isHighlighted(key)"
                [class.piano-key--tonic]="isTonic(key)"
                [attr.aria-label]="keyAriaLabel(key)"
                (click)="notePressed.emit(key.pitchClass)"
              >
                <span class="piano-key__label">{{ key.label }}</span>
              </button>
            }
          </div>

          <div class="keyboard__blacks">
            @for (key of blackKeys(); track key.id) {
              <button
                type="button"
                class="piano-key piano-key--black"
                [class.piano-key--highlighted]="isHighlighted(key)"
                [class.piano-key--tonic]="isTonic(key)"
                [style.left.%]="key.left"
                [attr.aria-label]="keyAriaLabel(key)"
                (click)="notePressed.emit(key.pitchClass)"
              >
                <span class="piano-key__label">{{ key.label }}</span>
              </button>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .piano {
      padding: clamp(18px, 2.5vw, 28px);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background: var(--color-surface);
      box-shadow: 0 16px 50px rgb(0 0 0 / 7%);
    }

    .piano__header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 18px;
    }

    h3 {
      margin-top: 7px;
      color: var(--color-text);
      font-size: clamp(1.2rem, 2.2vw, 1.55rem);
      font-weight: 550;
      letter-spacing: -0.035em;
    }

    .piano__hint {
      max-width: 330px;
      color: var(--color-text-subtle);
      font-size: 10.5px;
      line-height: 1.45;
      text-align: right;
    }

    .piano__scroll {
      overflow-x: auto;
      padding-bottom: 4px;
      scrollbar-color: var(--color-border-strong) transparent;
    }

    .keyboard {
      position: relative;
      min-width: 560px;
      height: 164px;
    }

    .keyboard__whites {
      display: grid;
      grid-template-columns: repeat(14, minmax(25px, 1fr));
      height: 100%;
    }

    .piano-key {
      position: relative;
      border: 1px solid var(--color-border-strong);
      transition:
        background-color var(--duration-fast) var(--ease-out),
        border-color var(--duration-fast) var(--ease-out),
        box-shadow var(--duration-fast) var(--ease-out);
    }

    .piano-key:hover,
    .piano-key:focus-visible {
      z-index: 5;
      border-color: var(--color-primary);
    }

    .piano-key--white {
      display: flex;
      align-items: flex-end;
      justify-content: center;
      min-width: 0;
      padding: 0 2px 10px;
      border-radius: 0 0 5px 5px;
      background: linear-gradient(180deg, var(--color-surface-raised), var(--color-bg-soft));
      color: var(--color-text-subtle);
    }

    .piano-key--black {
      position: absolute;
      top: 0;
      z-index: 2;
      width: 6.1%;
      height: 100px;
      padding: 0 2px 7px;
      border-color: rgb(0 0 0 / 38%);
      border-radius: 0 0 4px 4px;
      background: linear-gradient(180deg, #202b3c, #0a0e14);
      color: #9cabc0;
      transform: translateX(-50%);
    }

    .piano-key--highlighted {
      border-color: color-mix(in srgb, var(--color-success) 72%, var(--color-border-strong));
      background: linear-gradient(
        180deg,
        color-mix(in srgb, var(--color-success) 35%, var(--color-surface-raised)),
        color-mix(in srgb, var(--color-success) 15%, var(--color-bg-soft))
      );
      color: var(--color-success);
      box-shadow: inset 0 -4px 0 color-mix(in srgb, var(--color-success) 45%, transparent);
    }

    .piano-key--black.piano-key--highlighted {
      background: linear-gradient(180deg, #4ba77f, #1d634a);
      color: #dcffed;
    }

    .piano-key--tonic {
      border-color: color-mix(in srgb, var(--color-primary) 82%, var(--color-border-strong));
      box-shadow:
        inset 0 -4px 0 var(--color-primary),
        0 0 0 1px color-mix(in srgb, var(--color-primary) 18%, transparent);
    }

    .piano-key__label {
      max-width: 100%;
      overflow: hidden;
      font-family: var(--font-mono);
      font-size: 9px;
      line-height: 1;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .piano-key--black .piano-key__label {
      font-size: 8px;
    }

    @media (max-width: 620px) {
      .piano__header {
        align-items: flex-start;
        flex-direction: column;
        gap: 8px;
      }

      .piano__hint {
        max-width: none;
        text-align: left;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PianoKeyboard {
  private readonly nomenclature = inject(NomenclatureService);
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;

  readonly highlightedPitchClasses = input.required<readonly number[]>();
  readonly tonicPitchClass = input.required<number>();
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly hint = input.required<string>();
  readonly ariaLabel = input.required<string>();
  readonly notePressed = output<number>();

  protected readonly whiteKeys = computed(() => this.buildWhiteKeys());
  protected readonly blackKeys = computed(() => this.buildBlackKeys());

  protected isHighlighted(key: PianoKey): boolean {
    return this.highlightedPitchClasses().includes(key.pitchClass);
  }

  protected isTonic(key: PianoKey): boolean {
    return key.pitchClass === this.tonicPitchClass();
  }

  protected keyAriaLabel(key: PianoKey): string {
    const parts = [key.label];

    if (this.isTonic(key)) {
      parts.push(this.t().circle.pianoKeyTonic);
    }

    if (this.isHighlighted(key)) {
      parts.push(this.t().circle.pianoKeyInScale);
    }

    return parts.join(', ');
  }

  private buildWhiteKeys(): PianoKey[] {
    return Array.from({ length: 14 }, (_, index) => {
      const octave = 4 + Math.floor(index / 7);
      const letter = WHITE_LETTERS[index % 7];
      const pitchClass = this.pitchClassForLetter(letter);

      return this.createKey(
        `${letter}${octave}`,
        letter,
        0,
        pitchClass,
        octave,
        index * (100 / 14),
      );
    });
  }

  private buildBlackKeys(): PianoKey[] {
    const keys: PianoKey[] = [];

    for (let octave = 4; octave <= 5; octave += 1) {
      const whiteIndex = octave === 4 ? 0 : 7;
      for (const blackKey of BLACK_KEYS) {
        const note = this.chromaticNote(blackKey.pitchClass);

        keys.push(
          this.createKey(
            `${note.letter}${note.accidental}${octave}`,
            note.letter,
            note.accidental,
            blackKey.pitchClass,
            octave,
            ((whiteIndex + blackKey.whiteOffset) * 100) / 14,
          ),
        );
      }
    }

    return keys;
  }

  private createKey(
    id: string,
    letter: 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B',
    accidental: Accidental,
    pitchClass: number,
    octave: number,
    left: number,
  ): PianoKey {
    const note = noteName(letter, accidental);

    return {
      id,
      pitchClass,
      octave,
      note,
      label: this.nomenclature.name(note),
      left,
    };
  }

  private pitchClassForLetter(letter: (typeof WHITE_LETTERS)[number]): number {
    const pitchClasses: Readonly<Record<(typeof WHITE_LETTERS)[number], number>> = {
      C: 0,
      D: 2,
      E: 4,
      F: 5,
      G: 7,
      A: 9,
      B: 11,
    };

    return pitchClasses[letter];
  }

  private chromaticNote(pitchClass: number): ReturnType<typeof noteName> {
    const notes = [
      noteName('C'),
      noteName('C', 1),
      noteName('D'),
      noteName('D', 1),
      noteName('E'),
      noteName('F'),
      noteName('F', 1),
      noteName('G'),
      noteName('G', 1),
      noteName('A'),
      noteName('A', 1),
      noteName('B'),
    ];

    return notes[pitchClass];
  }
}
