# Accessibility

The application targets **WCAG 2.1 and 2.2 level AA**. Accessibility is verified automatically with
[axe-core](https://github.com/dequelabs/axe-core) through Playwright, and the implementation follows
the same model manually.

## Automated audit

`e2e/accessibility.spec.ts` runs axe with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and
`wcag22aa` tags against:

- the studio home in the default dark theme,
- the circle explorer in the default dark theme,
- the learning page in the default dark theme,
- the explorer in the light theme,
- the learning page after answering a question (correct/incorrect feedback and the next action).

```bash
npm run e2e -- e2e/accessibility.spec.ts
```

The suite fails if any detectable violation is reported. Automated checks do not replace manual
screen-reader testing, but they protect the most common regression points: names, roles, contrast,
landmarks and focusable content.

Playwright runs with `reducedMotion: 'reduce'`, which activates the application reduced-motion rules
and prevents entrance animations from producing transient false contrast failures.

## Colour and contrast

Design tokens are defined in `src/styles.scss`. The subtle-text tokens were adjusted during Phase 7
so small text meets the 4.5:1 threshold in both themes:

| Token                    | Dark      | Light     |
| ------------------------ | --------- | --------- |
| `--color-text`           | `#e9eef5` | `#0d1522` |
| `--color-text-muted`     | `#8c99ab` | `#5a6678` |
| `--color-text-subtle`    | `#7b8a9e` | `#627086` |
| `--color-accent`         | `#e6a15c` | `#9a5a12` |
| `--color-primary`        | `#6b8dff` | `#4169dc` |
| `--color-primary-strong` | `#aebdff` | `#2457d6` |

Additional rules:

- Primary buttons render `--color-bg` text over `--color-primary`, which passes in both themes.
- The `info` badge uses `--color-primary-strong` for its label, avoiding the 4.38:1 edge case of the
  light theme's base primary colour.
- Focus indicators use a 2px `--color-primary` outline with a 3px offset.

## Keyboard model

- A skip link is the first focusable element and jumps to `#main-content`.
- The home catalog uses heading levels and lists. Available modules are links; planned modules are
  static articles, so they never enter the tab order.
- The circle is exposed as a group of twelve native buttons. Arrow keys move selection and focus
  clockwise/counter-clockwise; `Enter` and `Space` activate the focused key.
- Relation buttons and the piano keys are native buttons and participate in normal tab order.
- Route changes move focus to the main content region after the first render.
- In learning mode, answer options keep focus when marked `aria-disabled` after a wrong attempt,
  focus moves to “Next question” when a round is solved, and moves to the question heading after
  advancing or restarting.

## Screen-reader output

- The selected circle key is announced through a polite live region that includes the key and its
  signature.
- Circle key labels include the relative minor and the key signature.
- Piano labels include octave, note, and whether the note is the tonic or belongs to the selected
  scale.
- The quiz feedback region is a polite status region. The answer options group is labelled.
- Language and nomenclature segmented controls include their visible text in the accessible name.

## Motion

`prefers-reduced-motion: reduce` disables smooth scrolling and collapses animation and transition
durations to 1ms. Playwright uses this preference so audits and E2E runs are deterministic.
