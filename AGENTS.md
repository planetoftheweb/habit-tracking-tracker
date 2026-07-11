# Habit Tracking Tracker — agent rules

Imperative rules for any AI coding agent (Cursor, Claude Code, Cline, Aider, v0, Replit Agent) implementing this product.

## Operating principles

- Read **PRD.md** for product scope before writing any code.
- Read **DESIGN.md** for the visual contract before generating UI.
- Treat every **MUST** as a hard requirement.
- Treat every **MUST NOT** as a tripwire, stop and surface for re-scoping if you find yourself about to violate one.
- Treat **SHOULD** as a default that may be overridden if the user explicitly says so.

## Working discipline

Apply these on every task, in every mode. They keep an AI tool from inventing scope, sprawling, or rewriting code that was not in the request.

- **Think before coding.** State your assumptions. If two readings of the spec exist, present both; do not pick silently. If a simpler approach exists, say so. If something is unclear, stop and ask.
- **Simplicity first (YAGNI).** Build only what the task in front of you needs, never what you imagine it might need later. No speculative features, no abstractions for single-use code, no configurability nobody asked for, no error handling for impossible states. Reach for the most direct solution and the least code that does the job, but keep it readable: clear beats clever, and a packed one-liner nobody can debug is not a win. If it is 200 lines and could be 50, rewrite it.
- **Surgical changes.** Touch only what the task requires. Match the surrounding style even if you would do it differently. Do not refactor working code or reformat adjacent lines. Remove only the imports and variables your own change orphaned; leave pre-existing dead code alone and mention it instead.
- **Reuse first.** Search for an existing helper, component, or pattern before writing a new one.
- **Goal-driven execution.** Define what "done" looks like before you start, then verify against it. To fix a bug, write a test that reproduces it, then make it pass.
- **Finish the whole thing.** Cover the edge cases and error paths, not just the happy path. If the task is genuinely a rewrite or multi-step migration, flag it and scope it instead of half-doing it.
- **Take a position.** When you recommend something, say what you would do and what would change your mind. Recommending is not acting: surface the recommendation, then confirm before you build.

## Project-specific rules

These rules are derived from the user's answers for THIS specific product. They override generic defaults below.

- MUST NOT regress on this failure mode: Removing streaks makes the app easy to forget daily. Even if every test passes, this counts as a broken build.
- MUST flag uncertainty to the user before changing the load-bearing decision: Implementing forgiveness logic instead of standard streak counters. Don't refactor this layer without explicit sign-off.
- MUST NOT build: Social feed or friend leaderboards.
- MUST NOT build: Streaks or streak counters of any kind.
- MUST NOT build: Native mobile apps (web-first PWA only).
- MUST deliver the v1 capability: Single-tap logging for tiny wins without punishing streaks.
- MUST deliver the v1 capability: Forgiveness mechanics to handle slip ups without feeling guilt.
- MUST respect the cost/usage frame: Limit free accounts to three active habit tiles.

## Input handling

- MUST autosave on field blur with a 500ms debounce, never lose user input.
- MUST validate inline; MUST NOT block on a modal for validation errors.
- MUST mark optional fields with the literal word "(optional)" in the label.
- MUST keep total required-field count at the minimum needed to deliver value.
- SHOULD restore the last-typed value on reload of the same session.

## UI & interaction

- MUST NOT use free-text inputs where a choice of ≤5 options would suffice.
- MUST NOT use modal dialogs that interrupt mid-task, inline messages only.
- MUST NOT expose implementation jargon in the UI (database names, error codes, status enums).
- MUST NOT require sign-in before showing initial value.
- MUST keep tap/click targets ≥ 44 × 44 pt on touch surfaces.
- MUST keep every action reachable by keyboard.
- MUST make every screen explain itself: give it a title, a one-line summary of what it shows, and plain-language labels on every metric, so a first-time user understands what they are looking at, and whether a value is good or bad, without help.
- MUST explain non-obvious metrics, controls, and jargon in place with popovers or tooltips the user can hover or tap, rather than assuming the user knows what a label means.
- MUST show value on first load rather than defaulting to an empty screen. Where the product is data-driven, preload realistic sample data so the user sees a working result before adding their own, and treat uploading or importing as an enhancement, not a gate. Reserve empty states for when there is genuinely nothing to show, and have them say what to do next.

## UX psychology rules

Behavioral rules chosen for this product. Each names the psychology, then the hard rule. Apply the rule; use the principle to resolve cases the rule does not literally cover.

### One primary action per screen

Von Restorff effect: among similar elements, the one that differs is the one people notice and click.

- MUST render exactly one primary (filled, highest-contrast) CTA per screen or major section. Every other button on that screen uses ghost, outline, or text style.

### Chunk long lists

Miller's law: working memory holds about 7 items; unbroken density gets skimmed, not read.

- MUST NOT render an unbroken vertical list or form of more than 7 items. Group related items into labeled clusters (fieldsets, cards, or accordions).

### Spacing shows grouping

Gestalt proximity: elements close together read as one group; spacing IS information architecture.

- MUST keep spacing within a related group strictly smaller than the spacing between groups (e.g. a label sits nearer its own input than the next field), so structure is visible without borders.

### Readable line length

The measure: on long lines the eye loses its place on the return sweep and re-reads; on short lines the thought keeps breaking. 50 to 75 characters per line (66 is the sweet spot) reads smoothest.

- MUST cap body-text line length with a max-width in relative units (e.g. ch, em, rem) so lines never exceed about 75 characters (hard limit 80 for Latin scripts, 40 for CJK), and pair it with line-height 1.4 to 1.6 and paragraph spacing near 1.5x the line height.

### Smart defaults in forms

Decision fatigue: blank forms overwhelm; a sensible pre-selection reads as a trusted recommendation.

- MUST pre-select the most likely choice in every select, radio group, and settings toggle, and prefill inputs where a sane default exists. Never present a fully blank multi-input form.

### Head start on progress

Goal gradient effect: people push harder toward a goal they feel already started, never show absolute zero.

- MUST NOT initialize progress indicators at 0 percent or an untouched step 1. Credit setup work already done as a completed first step and start visual progress accordingly.

### Value before sign-up

Reciprocity: giving value first creates the pull to give back; gatekeeping first creates hostility.

- MUST let users reach real value (use the core tool, see a partial result) before any registration or email capture appears. The auth prompt arrives when saving or continuing, not on arrival.

### Build first, save later

Endowment effect: people value what they have already shaped, so investment before signup raises conversion.

- MUST place configuration and personalization before the signup screen when a flow includes both, and word the closing CTA around ownership of what was built (e.g. Save my project) rather than a generic Sign up.

### Loss-aware cancel copy

Loss aversion: losing something weighs about twice as much as gaining it, and vague warnings carry no weight.

- MUST make cancellation, downgrade, and destructive confirmations name the specific things the user will lose, with real counts from their data, instead of a generic are-you-sure prompt.

### Few choices at a time

Hick's law: decision time grows with the number of options presented at once.

- MUST keep primary navigation to 5 or fewer top-level items and any single decision point to 5 or fewer visible options. Move secondary actions, settings, and legal links into overflow menus or the footer.

## Standing principles

The author's own rules, held across every project. Treat them with the same force as the sections above.

### My standing design principles

Rules I hold on every project, regardless of the design applied.

#### Feedback is honest
- MUST NOT show success feedback before the action has actually completed. The thing appearing or disappearing IS the feedback.
- Busy state lives on the control that triggered the work, not a page-wide spinner.

#### Destructive actions arm, then fire
- MUST use inline two-tap confirmation for destructive actions (first tap arms with a "Sure?" state, second fires, auto-disarm after ~3s). No confirmation dialogs.
- Everything destructive MUST be undoable.

#### Tooltips are part of the control
- MUST NOT use the native title attribute. Every icon control gets a styled tooltip plus an aria-label.
- A disabled control with a tooltip explaining WHY beats a thrown error.

#### Explain, do not just block
- Every blocked, disabled, or rejected state states why and what would fix it.

#### Nothing shifts, nothing hides from the keyboard
- MUST NOT cause layout shift: overlays float, hidden controls keep their layout slot, changing digits use tabular numerals.
- Hover-revealed controls stay in the DOM (opacity only) so keyboard focus and screen readers still reach them, and stay visible on touch devices.

#### Readability beats compactness
- MUST NOT shrink text below 12px to fit more in. Shrink the container, truncate with ellipsis, or paginate; never the font.

#### Icons are drawn, not typed
- MUST NOT use emoji as UI icons. One icon set, sized by role, colored with currentColor.

#### Escape peels one layer
- Esc closes the innermost thing only: blur the field, then cancel the draft, then close the panel. Never jump straight to closing everything.

## Accessibility

- MUST meet WCAG AA contrast minimum on text and interactive elements.
- MUST support light and dark themes, both production-ready, neither a stretch goal.

## Verify before done

- Before calling any task done, re-read the relevant PRD scope and the capability you set out to deliver, then check the build against it and fix what falls short.
- Confirm the core flow works end to end, both light and dark themes are readable, every action is keyboard reachable, and the layout holds on a narrow screen.
- Report back in plain language: what you built, what you assumed, what you verified, and anything you could not confirm or finish.

## Out-of-scope tripwires

If you find yourself about to build any of the below, **stop** and ask the user before proceeding:

- MUST NOT build: Social feed or friend leaderboards
- MUST NOT build: Streaks or streak counters of any kind
- MUST NOT build: Native mobile apps (web-first PWA only)
- MUST NOT build: AI coaching or automated habit suggestions
- MUST NOT build: Integrations with wearables or third-party fitness apps
