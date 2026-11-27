<div align="center">
  <img src="./public/logo.svg" alt="PYQ Hub Logo" width="84" height="84" />
  <h1>PYQ Hub</h1>
  <p>
    <strong>IITM BS Diploma Previous Year Question Papers Dashboard</strong><br />
    Quiz 1, Quiz 2, and End-Term (FN &amp; AN) papers compiled across 16 terms (Sep 2021 – Sep 2026).
  </p>

  <p>
    <strong>Live Link:</strong> <a href="https://pyqhub-iitmbs.vercel.app/">https://pyqhub-iitmbs.vercel.app/</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Terms-16%20(2021%E2%80%932026)-6366F1?style=flat-square" alt="16 Terms" />
    <img src="https://img.shields.io/badge/Courses-13%20Diploma-38BDF8?style=flat-square" alt="13 Courses" />
    <img src="https://img.shields.io/badge/Papers-622%20PDFs-8B5CF6?style=flat-square" alt="622 PDFs" />
    <img src="https://img.shields.io/badge/Stack-React%2019%20%C2%B7%20Vite%20%C2%B7%20Tailwind%20v4-FB923C?style=flat-square" alt="Tech Stack" />
  </p>
</div>

---

## Features

- **16 Terms Compiled (Sep 2021 – Sep 2026)**: 622 direct Google Drive PDF links covering Quiz 1, Quiz 2, Quiz 3 (Sep 2021), and End-Term (Forenoon & Afternoon), with OPPE excluded and ongoing Sep 2026 slots marked `"To be added"`.
- **Smart Landing View**: Opens directly on the latest completed term (`May 2026`), with one-click quick jumps to `All Terms`, `Sep 2026`, `May 2026`, `Jan 2026`, `Sep 2025`, `May 2025`, and `Jan 2025`.
- **Fast Search & Cascading Filters**: Live subject/term autocomplete (`/` or `Ctrl/Cmd + K`), track toggle (`All Tracks`, `Data Science`, `Programming`), subject selector, year/season filters, and exam type filter.
- **Cards & Rows Views**: Switch between responsive card grids and compact horizontal tables on desktop.
- **Local Study Progress**: Bookmark papers for revision, mark papers as practiced, and copy direct PDF links—saved automatically in `localStorage`.
- **Light & Dark Themes**: Frosted-glass Light Theme (default) and matte charcoal Dark Theme with synchronized four-corner ambient lighting and smooth opposite-corner View Transition switching.
- **Upcoming Sections**: Dedicated sidebar tabs for subject-wise WhatsApp communities (`Community`) and paper submissions / feedback (`Submit & Feedback`).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **Motion** (`motion/react`) for smooth UI transitions
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ (or Bun)

### Local Development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

### Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

## Project Structure

```text
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── logo.svg                    # Brand logo & favicon
└── src/
    ├── App.tsx                     # Main dashboard layout, filters & routing
    ├── main.tsx                    # React entry point
    ├── index.css                   # Tailwind config, ambient backdrops & transitions
    ├── data/
    │   └── pyqData.ts              # Structured 16-term, 13-course PYQ dataset
    ├── hooks/
    │   ├── useTheme.ts             # Light/Dark theme state & View Transition toggle
    │   └── useStudyProgress.ts     # Local bookmarks & practiced progress persistence
    └── components/
        ├── Sidebar.tsx             # Navigation, year/term tree & mobile drawer
        ├── FilterBar.tsx           # Search autocomplete, track & cascading filters
        ├── GlassSelect.tsx         # Custom accessible dropdown select
        ├── PapersCardGrid.tsx      # Card grid view of course-term papers
        ├── PapersTable.tsx         # Compact horizontal rows view
        ├── PaperSlotCell.tsx       # Individual Quiz / End-Term PDF action tile
        ├── SubjectsDirectory.tsx   # All 13 courses grouped by track
        ├── SavedView.tsx           # Bookmarked & practiced papers dashboard
        └── UpcomingView.tsx        # Coming-soon pages for Community & Feedback
```
