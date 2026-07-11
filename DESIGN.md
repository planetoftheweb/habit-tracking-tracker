---
design_tokens:
  # Auto-derived from the DESIGN.md tables below. Edit the tables, not
  # this block (it is regenerated on every change).
  colors:
    light:
      bg: "#FBF7F1"
      surface: "#FFFFFF"
      border: "#E8E0D3"
      text-primary: "#2A2520"
      text-secondary: "#6B5F52"
      text-muted: "#7C7166"
      primary: "#C2410C"
      secondary: "#15803D"
      tertiary: "#B45309"
      cta: "#EAB308"
      success: "#16A34A"
      warning: "#D97706"
      danger: "#B91C1C"
      info: "#0369A1"
    dark:
      bg: "#1B1612"
      surface: "#26201B"
      border: "#3A332C"
      text-primary: "#F5EFE6"
      text-secondary: "#C5B8A8"
      text-muted: "#8B7E6E"
      primary: "#FB923C"
      secondary: "#4ADE80"
      tertiary: "#FBBF24"
      cta: "#FACC15"
      success: "#4ADE80"
      warning: "#FBBF24"
      danger: "#F87171"
      info: "#38BDF8"
  typography:
    display: "Outfit"
    body: "Montserrat"
    mono: "JetBrains Mono"
---

# Habit Tracking Tracker: design

Visual contract for this product. Treat this as the authoritative source for any UI you generate, colors, typography, spacing, motion, and component primitives. Do not invent new tokens; if something isn't covered here, ask before adding it.

**Build target: a professional editor (Cursor, Claude Code, VS Code).** Set up the full token system: CSS custom properties at `:root`, the type and spacing scales in the stack's styling layer, all in one tokens file the whole codebase imports. Extract shared components per the consistency rule; no screen defines its own colors.

## Design philosophy

Inviting, human, late-afternoon-light. Cream surfaces, terracotta and forest accents. Outfit carries the headlines; Montserrat keeps body text readable at length. JetBrains Mono for technical content.

**This brand is:** _inviting_ · _human_ · _honest_ · _tactile_ · _unhurried_

**This brand is NOT:** _cold_ · _clinical_ · _sterile_ · _machined_. When a visual choice would push the product toward one of these, flag it instead of shipping it.

## Color palette · Warm & cozy

> Inviting, human, late-afternoon-light. Cream surfaces, terracotta and forest accents.

### Light theme

| Token | Hex | Use |
| --- | --- | --- |
| `--bg` | `#FBF7F1` | Page background |
| `--surface` | `#FFFFFF` | Cards, raised surfaces (see Modals section for dialog-specific rules) |
| `--border` | `#E8E0D3` | Subtle dividers and input borders |
| `--text-primary` | `#2A2520` | Body copy, headings |
| `--text-secondary` | `#6B5F52` | Helper text, captions |
| `--text-muted` | `#7C7166` | Disabled / least-emphasis copy |
| `--primary` | `#C2410C` | Primary action, brand emphasis |
| `--secondary` | `#15803D` | Secondary highlights, accents |
| `--tertiary` | `#B45309` | Decorative pops, tags |
| `--cta` | `#EAB308` | The single most-important CTA per page |
| `--success` | `#16A34A` | Confirmations, positive feedback |
| `--warning` | `#D97706` | Soft caution states |
| `--danger` | `#B91C1C` | Destructive actions, errors |
| `--info` | `#0369A1` | Neutral informational accents |

### Dark theme

| Token | Hex | Use |
| --- | --- | --- |
| `--bg` | `#1B1612` | Page background |
| `--surface` | `#26201B` | Cards, raised surfaces (see Modals section for dialog-specific rules) |
| `--border` | `#3A332C` | Subtle dividers and input borders |
| `--text-primary` | `#F5EFE6` | Body copy, headings |
| `--text-secondary` | `#C5B8A8` | Helper text, captions |
| `--text-muted` | `#8B7E6E` | Disabled / least-emphasis copy |
| `--primary` | `#FB923C` | Primary action, brand emphasis |
| `--secondary` | `#4ADE80` | Secondary highlights, accents |
| `--tertiary` | `#FBBF24` | Decorative pops, tags |
| `--cta` | `#FACC15` | The single most-important CTA per page |
| `--success` | `#4ADE80` | Confirmations, positive feedback |
| `--warning` | `#FBBF24` | Soft caution states |
| `--danger` | `#F87171` | Destructive actions, errors |
| `--info` | `#38BDF8` | Neutral informational accents |

**Contrast rules:** every text/background pairing MUST meet WCAG AA (4.5:1 for body text, 3:1 for large text). When in doubt, run a contrast check before shipping.

**Gradients:** this product uses flat color fills only. Do not introduce gradients on buttons, badges, or backgrounds.

## Typography · Outfit + Montserrat

Outfit carries the headlines; Montserrat keeps body text readable at length. JetBrains Mono for technical content.

### Font families

- **Display / Headings:** Outfit (weights 500, 700, 800)

 - Google Fonts: https://fonts.googleapis.com/css2?family=Outfit:wght@500;700;800&display=swap

 - Stack: `'Outfit', system-ui, -apple-system, sans-serif` 

- **Body / UI:** Montserrat (weights 600, 700, 800)

 - Google Fonts: https://fonts.googleapis.com/css2?family=Montserrat:wght@200&display=swap

 - Stack: `'Montserrat', system-ui, -apple-system, sans-serif` 

- **Code / Mono:** JetBrains Mono (weights 100, 200, 300, 400, 500, 600, 700, 800)

 - Google Fonts: https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100..800&display=swap

 - Stack: `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` 

**Syntax highlighting:** Prism (https://prismjs.com). Light mode uses theme `default`, dark mode uses theme `okaidia`; switch with the app's color mode. Use it for every code sample. Do not mix in a second highlighter or extra themes. (Options considered: Prism, highlight.js, CodeMirror, none.)

**Charts:** if the product renders charts or data visualizations, use shadcn/ui charts (https://ui.shadcn.com/charts) for all of them. Theme every series from the palette tokens above, in order: `--primary`, `--secondary`, `--tertiary`, `--cta`. Axis text uses `--text-muted`, gridlines use `--border`. Do not mix charting libraries. (Options considered: Recharts, shadcn/ui charts, Chart.js, Apache ECharts, D3, none.)

**Headline weight:** 900. **Body weight:** Regular. Display, heading, and body weights below reflect these; body stays inside the readable range.

### HTML setup

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;700;800&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@200;300;400&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100..800&display=swap">
```

**Color mode policy: Follow the system.** Default to `prefers-color-scheme`, persist a manual toggle per user, and honor it on return visits.

### Type scale (1.250 major-third ratio)

| Token | Size | Line height | Weight | Use |
| --- | --- | --- | --- | --- |
| `display` | 3.815rem / 61px | 1.05 | 900 | Marketing hero |
| `h1` | 3.052rem / 49px | 1.1 | 900 | Page title |
| `h2` | 2.441rem / 39px | 1.15 | 900 | Section heading |
| `h3` | 1.953rem / 31px | 1.2 | 700 | Sub-section |
| `h4` | 1.563rem / 25px | 1.25 | 700 | Card title |
| `body-lg` | 1.25rem / 20px | 1.55 | 400 | Lead paragraph |
| `body` | 1rem / 16px | 1.6 | 400 | Default body |
| `body-sm` | 0.875rem / 14px | 1.5 | 400 | Helper text |
| `caption` | 0.75rem / 12px | 1.4 | 500 | Captions, labels |
| `mono` | 0.875rem / 14px | 1.55 | 400 | Code, technical detail |

**Measure (house rule):** body text MUST cap line length at 50 to 75 characters (66 is the sweet spot, hard limit 80 for Latin scripts, 40 for CJK). Set it with a `max-width` in relative units (`ch`, `em`, `rem`), never a full-viewport paragraph, and pair it with the line heights above so the eye's return sweep lands on the right line.

**Minimum sizes (house rule):** running copy MUST be `body` (16px) or larger. Helper and secondary text never drops below `body-sm` (14px). `caption` (12px) is reserved for uppercase micro-labels (badges, kbd hints, eyebrow labels) with letter-spacing; it never carries a sentence. Nothing renders below 12px, ever. Never combine the smallest size with the lowest-contrast text color; small text uses `--text-secondary` or stronger. If a layout only works with smaller text, cut copy or give the element more room instead.

## Spacing scale (4px base)

| Token | Value | Use |
| --- | --- | --- |
| `space-1` | 4px / 0.25rem | Hairline gap between adjacent icons/text |
| `space-2` | 8px / 0.5rem | Tight inline gap |
| `space-3` | 12px / 0.75rem | Default control padding |
| `space-4` | 16px / 1rem | Default block padding |
| `space-5` | 24px / 1.5rem | Section padding |
| `space-6` | 32px / 2rem | Generous separation |
| `space-8` | 48px / 3rem | Block-to-block divider |
| `space-10` | 64px / 4rem | Hero / large layout breathing room |

**Rule:** stick to multiples of 4. Never ship a 13px or 17px value, they break vertical rhythm.

## Border radius

**Shape language: Soft.** The modern default: friendly without being bubbly. Every radius comes from this table; never invent a one-off corner.

| Token | Value | Use |
| --- | --- | --- |
| `radius-sm` | 6px | Small inputs, chips |
| `radius-md` | 10px | Buttons, default inputs |
| `radius-lg` | 16px | Cards, dialogs |
| `radius-xl` | 24px | Hero blocks, large media |
| `radius-full` | 9999px | Pills, avatar circles |

## Elevation (shadows)

```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.06), 0 1px 1px rgba(0,0,0,0.04);
--shadow-md: 0 4px 8px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.05);
--shadow-lg: 0 12px 24px rgba(0,0,0,0.10), 0 6px 12px rgba(0,0,0,0.06);
--shadow-xl: 0 24px 48px rgba(0,0,0,0.14), 0 12px 24px rgba(0,0,0,0.08);
```

Use shadow sparingly, borders + background contrast usually carry depth better in dark mode. Never combine `shadow-xl` with `border-2` on the same element.

## Motion

| Token | Duration | Easing | Use |
| --- | --- | --- | --- |
| `motion-fast` | 120ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover, focus, micro-state |
| `motion-normal` | 220ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Default UI transition |
| `motion-slow` | 360ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Modals, page transitions |
| `motion-spring` | 480ms | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful confirmations |

**Respect `prefers-reduced-motion`**, fall back to opacity-only transitions when the user has it on.

**Animation techniques to use:** Micro-interactions, Hover states, Scroll-driven animations, Staggered list reveals, Success celebrations, Drag-and-drop feedback. Apply them where they fit naturally, don't force one onto every screen.

## Page structure, navigation & first-run

How the product is organized and what a visitor meets first. These reflect the chosen design answers; where an answer was skipped, the single-page default applies.

### First-run splash

- Show a small, dismissible welcome overlay on first visit: one sentence of value and a single CTA, anchored to a corner or a slim bar.
- Gate on a `seen-welcome` flag and never re-show after dismissal. Escape and a visible close control both dismiss it.
- The page behind it MUST be usable immediately; the overlay MUST NOT trap focus.

### Hero

- Big-headline hero: one outcome-named headline, a one-line sub-head, and a single primary CTA.
- Exactly one primary CTA in the hero. Any secondary action MUST read as lower priority (ghost or text style).

### Navigation

- Bottom tab bar on every screen, app-style: three to five tabs, each an icon with a short label (never icon-only). The active tab MUST be visually unmistakable.
- Respect device safe-area insets, keep the bar visible above the keyboard where feasible, and on desktop widths move the same items to a top bar or rail rather than stretching a phone pattern.
- Keep primary nav to about five items, show a visible active/current state, and keep the nav reachable (sticky or an in-reach return control) on long pages.

### Page architecture

- App shell: one screen that updates in place. Persistent chrome (nav plus key actions) stays put while the main panel swaps. Reflect view state in the URL so screens are linkable and the back button works.

### Responsive & wide desktop

- Design mobile-first, but MUST actively use the width at >=1280px: multi-column layouts, side-by-side panels, and per-content `max-width`s. Never letterbox the whole app into one narrow centered column on a wide screen.
- Fluid type with `clamp` between breakpoints, tap targets >=44px, and no horizontal scroll at 320px.

### Explanatory overlays

- Explain features in place with hover/focus popovers or a short inline tip, not a separate docs trip. Each MUST open on focus as well as hover, close on Escape, and MUST NOT trap focus.
- Keep overlay copy to one or two sentences and link out for depth.

## Component primitives

**Consistency (house rule):** every repeated pattern is ONE component, reused. If two screens show the same kind of thing (a card, an option row, a picker, a confirmation), they use the same component with the same behavior; a second hand-rolled variant of an existing pattern is a bug, not a style choice. Before building any UI, look for the primitive below that already does the job, and when a new pattern earns its place, extract it into a component the first time it repeats.

Apply these baseline styles to every UI primitive you generate.

### Buttons

- **Primary**, `--cta` background, `--text-primary` foreground (or white on dark CTA), `radius-md`, `space-3` vertical / `space-4` horizontal padding, min-height 44px.
- **Secondary**, transparent background, `--primary` text, 2px `--primary` border.
- **Ghost**, transparent background, `--text-secondary` text, no border, `--surface` hover.
- **Destructive**, `--danger` background, white text. Confirm before firing.
- **States**, hover (8% darken), focus (2px ring `--primary` at 40% opacity, 2px offset), active (12% darken), disabled (50% opacity, `cursor: not-allowed`).
- **Disabled controls explain themselves:** a disabled button carries nearby helper text or a hover/focus tip saying WHY it is disabled and what unlocks it. Never a silently dead control.

### Inputs

- 2px `--border` border, `radius-md`, `space-3` padding.
- Focus: border swaps to `--primary` (no glow). Maintain WCAG AA contrast.
- Error: border `--danger`, helper text `--danger`. Never rely on color alone, include an icon or label.

### Forms

- **Labels:** inside the field — a small persistent label (`caption` size, `--text-secondary`) pinned to the field's top-left corner with the value below it; the field grows taller to hold both. The label NEVER disappears when the value fills in (a label that vanishes is placeholder-as-label, which is banned).
- **Validation:** inline on blur — each field checks itself when the user leaves it, and clears its error the moment the input becomes valid.
- Error text renders directly under its field (feedback proximity), never only in a toast or a distant summary.
- Never clear or reset what the user typed: failed submits keep every value, and destructive resets need an explicit control.
- Smart defaults: pre-select the likely option; never present a fully blank multi-input form.

### Selects / dropdowns

- Never ship native `<select>` chrome, it ignores every token above. Build a custom dropdown: an input-styled trigger (2px `--border`, `radius-md`) showing the selected label plus a drawn chevron, opening a `--surface` panel (`radius-lg`, 2px `--border`, `shadow-md`) under it.
- Options can carry a one-line `--text-muted` description or a small swatch when it helps the choice; the selected option reads in `--tertiary`.
- Esc and outside-click close. Arrow keys move a visible highlight, Enter selects, selecting closes. Trigger gets `aria-haspopup="listbox"` + `aria-expanded`; options get `role="option"` + `aria-selected`.

### Cards

- `--surface` background, 1px `--border`, `radius-lg`, `space-5` padding.
- Avoid `shadow-lg` on cards in dark mode, it muddies contrast. Lean on the border.

### Toasts / notifications

- **Feedback proximity (house rule):** the response to an interaction MUST appear where the interaction happened. Validation, permission gates, and confirmations for an on-screen control render inline, beside or directly under that control. Toasts are reserved for events with no on-screen anchor (background completions, cross-page effects, async results arriving after the user moved on). If a toast describes something the user just clicked, it is in the wrong place; move it inline.
- Bottom-right anchored, slide-in over 220ms.
- Success → `--success` left border. Warning → `--warning`. Danger → `--danger`. Info → `--info`.
- Auto-dismiss after 5s except for `danger` (sticky until dismissed).

### Empty states

- First-run screens show a quiet single-line hint where content will appear (`--text-muted`, `body-sm`), plus the creation control in reach. No illustrations, no drama.
- No screen may ever render as a bare blank. Every list, table, search, and filter has a designed empty state.
- Empty search/filter results MUST say what was searched and offer a reset ("No results for 'x'. Clear filters").

### Collections & option rows

- On phones and narrow viewports, collections of cards (galleries, option pickers, related items) lay out as ONE horizontal row per group: fixed-width cards, native trackpad/touch scrolling with snap points, and paging arrows that appear only when the row actually overflows. Never hijack vertical scroll, and never hide the fact that more exists (let a partial card peek).
- On desktop (>=1024px), a group may instead wrap into a grid that fills the available width, and a narrow side rail may stack the same cards vertically in a compact form. Prefer wrapping over horizontal scrolling on desktop whenever the content fits; arrows disappear with the overflow.
- Whichever layout, every collection in the product uses the SAME card component (consistency rule above); the layout adapts per viewport, the card component does not fork.

### Loading & layout stability

- **No layout shift:** reserve space for anything that loads late (images get width/height or `aspect-ratio`, async panels get min-heights). Content the user is reading MUST never jump.
- **Skeletons over spinners** for content areas: a skeleton in the shape of the coming content. Spinners only for sub-second, control-level waits.
- **Buttons own their wait:** a submitting button disables, shows its working state inline, and prevents double-submit. Never leave a clicked button looking idle.
- Anything past ~400ms shows progress; past ~10s it needs a cancel or a "we'll finish in the background" path.

### Modals / dialogs

- Never browser-native `alert`, `confirm`, or `prompt` — they freeze the page, ignore the design system, and cannot be styled. Confirmations use the app's own dialog and name specifically what will happen or be lost.
- 16px backdrop blur over a 50%-opacity black scrim.
- Centered, `max-width: 32rem`, `radius-xl`, `space-6` padding.
- Esc closes. Click-outside closes. First focusable element receives focus on open.

## Component do / don't

Use these as hard tripwires. If the implementation lands in the right column, stop and re-do it.

| Component | DO | DON'T |
| --- | --- | --- |
| Button | Outcome-named labels ("Save changes", "Delete jar") | Generic verbs ("Submit", "OK", "Cancel" alone) |
| Button | Solid `--danger` background on destructive | Gradient on destructive; red text on red bg |
| Input | Pick ONE error signal: red border OR red helper text | Combine red border + red icon + red helper (overkill) |
| Input | Visible label OR programmatic label + `aria-label` | Placeholder as the only label (vanishes on focus) |
| Toast | Auto-dismiss non-destructive after 5s | Persist any toast > 6s except `danger` (which is sticky) |
| Toast | Anchor bottom-right, slide in 220ms | Block the user's primary action with a centered banner |
| Modal | One primary action + one secondary (cancel/dismiss) | Three or more buttons of equal weight |
| Modal | Esc closes; first focusable gets focus on open | Trap the user with no Esc and no visible Close button |
| Card | Lean on `--border` in dark mode | Use `shadow-lg` on cards in dark mode (muddies contrast) |
| Icon | Pair with a visible label OR `aria-label` | Ship icon-only buttons with no accessible name |

## Iconography

- **Library:** Lucide (https://lucide.dev). 1500+ MIT icons, one consistent 2px stroke. The safe default. Use it for EVERY icon; never mix in a second set or a second variant/weight within it. (Options considered: Lucide, Heroicons, Phosphor, Tabler.)
- **Stroke width:** 1.75 for outline icons, 2 for ones that need more weight at small sizes.
- **Size scale:** 14 / 16 / 20 / 24 / 32, never ship a 13 or 17.
- **Color:** inherits `currentColor`. Don't hard-code icon fills.
- **Icon-only controls:** every one carries an accessible name (`aria-label`) and a hover/focus tip.
- **Drawn, never typed:** icons come from the set above as real SVGs. Typed glyphs (x, arrows, asterisks) and emoji are not UI controls.
- **Tooltips are styled in-app elements** that appear on hover AND keyboard focus. Never the native `title` attribute — it is slow, unstyled, and invisible to keyboard users.

## Imagery

- **Aspect ratios:** 16:9 (hero / video), 4:3 (card thumbnail), 1:1 (avatar / badge), 3:4 (mobile-first portrait).
- **Treatment:** apply consistent `radius-lg` (or `radius-full` for avatars). Avoid hard 0-radius photos in cards.
- **Empty / placeholder images:** use a subtle `--surface` block with a Lucide outline icon, not stock-photo silhouettes.

## Accessibility

- **Contrast:** every text/background pairing MUST meet WCAG AA. Use the tokens above, they're already vetted.
- **Focus:** every interactive element MUST show a visible focus ring (default: 2px `--primary` at 40% opacity, 2px offset). Never `outline: none` without a replacement.
- **Tap targets:** 44 × 44 px minimum on any touch surface.
- **Motion:** honour `prefers-reduced-motion: reduce`.
- **Color alone:** never use color as the only signal, pair with icon, label, or position.
- **Form labels:** every input MUST have a visible label or a programmatically associated one. Placeholder ≠ label.

## Tone & voice (UI copy)

**Voice: Playful.** Warm and energetic. Contractions everywhere, wins get celebrated in words, and at most ONE earned exclamation point per screen. Never wacky at the user's expense: errors stay kind and concrete.

- Plain language. No engineering jargon.
- Active voice. Short sentences.
- Buttons name the outcome ("Save changes", not "Submit").
- Errors say what happened AND how to fix it ("We couldn't load your PRDs. Try refreshing.").
- Confirmations are specific ("PRD saved · 2 sec ago", not just "Saved").
- Never lorem ipsum or filler copy, anywhere, at any stage. Write the real words, even in v1; placeholder text ships by accident.
- No em dashes in UI copy. Use commas, periods, or parentheses instead.

### Tone in practice (before → after)

Rewrite anything that lands in the left column. Match the right column's specificity.

| Before (don't ship) | After (ship) |
| --- | --- |
| Submit | Save changes |
| Are you sure? | Delete this saved item? Click Delete again to confirm. |
| Error: invalid email. | That email is already in use. Try signing in instead. |
| Something went wrong. | We could not reach the server. Check your connection, then retry. |
| Loading... | Loading your saved work. |
| Settings updated. | Changes saved. |
| Your project has been created. | Your project is live! |

---

**Implementation note:** Don't reinvent. If you need a token not listed here (a new shadow, a new size, a new color), surface the gap and ask before adding it. The whole point of this file is that there's ONE source of visual truth.
