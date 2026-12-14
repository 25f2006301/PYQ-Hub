# Smooth Sliding Button Transitions (Temporary Test)

Add a continuous, crisp sliding active-indicator transition across the Term selector, Quick Jump strip, Track toggle, and Cards/Rows view switcher so switching options feels fluid while keeping every button independently interactive and easily reversible after testing.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The scope and motion feel below reflect your confirmed choices. Because this is a **temporary test**, the implementation is intentionally self-contained with one shared motion preset so we can fine-tune speed or revert cleanly after you try it out.

- **Confirmed Decision 1 — Button Groups Included**: Apply the sliding active-pill transition to all four control groups:
  1. **Term Selector** (`All | Jan | May | Sep`)
  2. **Quick Jump Strip** (`All Terms`, `Sep 2026 · Updating`, `May 2026`, `Jan 2026`, `Sep 2025`, `May 2025`, `Jan 2025`)
  3. **Track Toggle** (`All Tracks | Data Science | Programming`)
  4. **Layout Switcher** (`Cards | Rows` in the top bar)
- **Confirmed Decision 2 — Motion Feel**: **Crisp and snappy spring slide (fast, zero bounce)** — critically damped physics that glides swiftly from the previous button to the newly clicked button and settles cleanly without overshooting or wobbling.
- **Recommended Default — Synchronized & Off-Strip Behavior**:
  - When a Quick Jump button changes the active term (for example, clicking `Sep 2026 · Updating` while `May 2026` is selected), **both** the Quick Jump indigo highlight and the `Term in 2026` pill glide to their new targets in sync.
  - When the user filters to an older year not shown in the Quick Jump strip (such as 2024), the Quick Jump highlight disappears cleanly and re-appears smoothly when a Quick Jump chip is selected again.

---

## 1. Overview & Core Concept

- **What It Does**: Replaces abrupt active-state color swaps on segmented controls and Quick Jump chips with a continuously animated shared highlight pill that glides horizontally between buttons—smoothly adapting its width when moving between shorter and longer labels (such as `May 2026` to `Sep 2026 · Updating`).
- **Target Audience / Persona**: IITM BS Diploma students rapidly switching between terms, seasons, tracks, and layouts while browsing PYQs on desktop and mobile.
- **Key Value**: Makes filter changes immediately legible—your eye naturally tracks where the active selection moved—without slowing down rapid clicks or altering each button's independent click and hover behavior.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Switching Terms (`All | Jan | May | Sep`)**: Clicking `Sep` while `May` is active glides the frosted active pill smoothly from `May` to `Sep`. Disabled seasons (such as `Jan` and `May` in 2021) remain non-interactive and dimmed.
2. **Clicking Quick Jump Chips**: Clicking `Sep 2026 · Updating` while `May 2026` is active smoothly slides and expands the glowing indigo pill horizontally across the gap onto `Sep 2026 · Updating`, while the `Term in 2026` highlight simultaneously glides from `May` to `Sep`.
3. **Switching Track & Layout**: Clicking between `All Tracks`, `Data Science`, and `Programming`, or toggling between `Cards` and `Rows`, glides the active pill smoothly within its container while preserving exact light and dark mode styling.
4. **Rapid Re-Clicking**: Clicking multiple options quickly redirects the in-flight spring mid-motion without lag, queuing, or stutter.

### Visual Identity & Theme
- **Aesthetic Direction**: Preserves PYQ Hub's existing frosted-glass precision—no layout shifts, color changes, or extra chrome.
- **Color Palette & Light/Dark Parity**:
  - *Segmented Controls (`Term`, `Track`, `Cards/Rows`)*: Light mode uses a crisp white elevated pill (`bg-white/95`, subtle indigo shadow) with indigo active text (`text-indigo-700`); Dark mode uses the elevated charcoal pill (`#232631` with subtle top inner highlight) and crisp white text.
  - *Quick Jump Strip*: Inactive chips retain their individual frosted borders and hover states so each chip reads as a distinct standalone button. The sliding active pill renders the signature indigo vertical gradient (`indigo-500` to `indigo-600` in Light, `#6366F1` to `#4F46E5` in Dark) with its soft glow and subtle top sheen cleanly layered behind the button text.
- **Typography & Layering**: Button labels and icons sit on a dedicated foreground layer (`z-10`) above the sliding pill so text remains sharp and never blurs or stretches during horizontal width morphing.

### Interactive Feedback & Motion
- **Spring Physics**: Critically damped, zero-bounce spring (`stiffness: 520, damping: 38, mass: 0.75`) delivering a snappy ~220ms glide that feels immediate and responsive.
- **Independent Button Feel**: Every button keeps its own pointer cursor, focus ring, `aria-pressed` accessibility state, and hover color feedback independently of the sliding pill.
- **Shadow Clipping Prevention**: The horizontally scrollable Quick Jump strip gets subtle vertical breathing room so the glowing indigo drop shadow is never clipped while sliding.
- **Reduced Motion Compliance**: Inherits the app's existing root `prefers-reduced-motion` configuration, automatically disabling sliding travel for users who prefer reduced motion.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Shared-Element Pill per Group (`layoutId`) vs. Manual Width/Offset Measurement**
  - *Chosen Approach*: Use scoped shared-element pills (`layoutId`) from the motion library already bundled in the app—one isolated identifier per control group.
  - *Why*: Automatically handles variable-width labels (like `Sep 2026 · Updating` vs. `May 2026`), responsive resizing, mid-flight click interruption, and zero extra dependencies or DOM resize listeners.
  - *Alternatives Considered*: Calculating `offsetLeft` / `offsetWidth` via React refs and CSS `transform` — requires extra ResizeObserver plumbing and breaks easily during font loading or horizontal scrolling.

- **Decision 2 — Individual Button Borders Retained on Quick Jump Strip**
  - *Chosen Approach*: Keep each Quick Jump chip's own standalone subtle border/surface underneath, while letting the active indigo gradient pill slide cleanly over the active button's footprint (`-inset-px`).
  - *Why*: Matches the request that every button looks and behaves individually while the active highlight still glides continuously from one chip to the next.
  - *Alternatives Considered*: Merging all Quick Jump buttons into one connected pill bar — rejected because it would visually alter the Quick Jump strip away from distinct pill buttons.

- **Decision 3 — Reversible Test Architecture**
  - *Chosen Approach*: Keep a single named spring transition constant and scoped active-pill spans without refactoring any filter state, URL/localStorage logic, or component APIs.
  - *Why*: Makes it effortless to either tweak speed/bounciness, narrow the effect to specific groups, or revert cleanly if you decide against keeping it.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Motion Isolation Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                       App Shell (MotionConfig: user)                    │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Top Bar — Layout Switcher                                         │  │
│  │  [ Cards ] [ Rows ]      ◀── layoutId: "desktop-display-mode-pill"│  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Filter Bar                                                        │  │
│  │  Track Toggle: [ All Tracks | Data Science | Programming ]        │  │
│  │                          ◀── layoutId: "track-toggle-pill"        │  │
│  │                                                                   │  │
│  │  Term Toggle:  [ All | Jan | May | Sep ]                          │  │
│  │                          ◀── layoutId: "term-season-pill"         │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Quick Jump Strip (scroll-safe padding, individual button shells)  │  │
│  │  [ All Terms ] [ Sep 2026 · Updating ] [ May 2026 ] [ Jan 2026 ]… │  │
│  │                          ◀── layoutId: "quick-jump-active-pill"   │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  Shared Spring Preset: { type: "spring", stiffness: 520,                │
│                          damping: 38, mass: 0.75 } (zero bounce)        │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State
- **Zero New App State**: All four groups continue to be driven directly by existing reactive state (`desktopDisplayMode`, `selectedTrack`, `selectedTerm`, and `selectedYear`). No extra local state or persistence keys are introduced.

### Interactive Component & State Mapping
- **Layout Switcher (`Cards` / `Rows`)**: Clicking either button calls `setDesktopDisplayMode`; the active button renders the shared `"desktop-display-mode-pill"` backdrop behind `z-10` icon and text.
- **Track Toggle (`All Tracks` / `Data Science` / `Programming`)**: Clicking any track calls `onTrackChange`; the active button renders `"track-toggle-pill"` behind `z-10` text.
- **Term Toggle (`All` / `Jan` / `May` / `Sep`)**: Clicking any enabled season calls `onTermChange`; the active button renders `"term-season-pill"` behind `z-10` text. Disabled seasons for 2021 remain non-clickable.
- **Quick Jump Strip**: Clicking any Quick Jump chip calls `handleSelectYearTerm(year, term)`, moving `"quick-jump-active-pill"` onto the clicked chip and simultaneously updating `selectedTerm` so `"term-season-pill"` glides in sync.
