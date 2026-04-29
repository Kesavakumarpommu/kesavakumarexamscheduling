# AGENTS.md — ExamFlow Project Architecture

## Overview

ExamFlow is a single-page application (SPA) that mimics Angular's component-router architecture using vanilla JavaScript. No framework, no build step — pure HTML/CSS/JS deployed directly on Netlify.

## Directory Structure

```
/
├── index.html              # App shell: sidebar nav + topbar + #pageContainer mount point
├── netlify.toml            # Netlify: publish dir = ".", security headers
├── styles/
│   └── main.css            # All styles — CSS variable design system, no utility framework
└── scripts/
    ├── data.js             # AppData object (mock DB) + getGrade() + calcGPA() globals
    ├── app.js              # App.toast(), App.modal() utilities + menu/sidebar bindings
    ├── router.js           # AppRouter.navigate(page) — re-renders #pageContainer
    └── pages/              # One file per "Angular component"
        ├── dashboard.js
        ├── timetable.js
        ├── rooms.js
        ├── invigilators.js
        ├── conflicts.js
        ├── markentry.js
        ├── grades.js
        ├── reports.js
        └── notifications.js
```

## Architecture Patterns

### Router (scripts/router.js)
`AppRouter.navigate(page)` sets active nav state, updates breadcrumb, calls `window.Page<Name>.render()` which returns an HTML string, and injects it into `#pageContainer`. No HTML history API — all in-memory navigation.

### Pages (scripts/pages/*.js)
Each page is a plain object on `window` (e.g. `window.PageDashboard`). The required interface is `render()` returning an HTML string. Pages may also have helper methods called from inline `onclick` handlers in their template.

### Data Layer (scripts/data.js)
`window.AppData` is a global mock database object. All pages read/write it directly. Helper functions `getGrade(marks)` and `calcGPA(studentId)` are also global. To connect to a real backend (Netlify Database/Functions), replace AppData reads/writes with API calls.

### Design System (styles/main.css)
All design tokens are CSS custom properties under `:root`. The color palette is navy/gold with semantic colors (green=pass, red=fail, amber=warning, blue=info). Never add inline colors outside the design token set — always use `var(--*)` references.

Key component classes:
- `.stat-card.{gold|blue|green|red}` — KPI cards with colored top border
- `.badge.badge-{gold|green|red|blue|amber|muted}` — status pills
- `.card` + `.card-header` + `.card-body` — container pattern
- `.btn.btn-{primary|secondary|ghost|danger}` + `.btn-{sm|xs}` — button variants
- `.form-control` — unified input/select/textarea styles
- `.marks-input` — specialized numeric input for mark entry

## Coding Conventions

- Pages use HTML string templates returned from `render()` — no DOM diffing
- Inline `onclick="Page<Name>.method()"` is the event binding pattern — acceptable for this architecture
- All user-facing numbers use `font-family: var(--font-mono)` (DM Mono)
- Headings use `font-family: var(--font-display)` (Crimson Pro)
- Never use `#000` or `#fff` — use `var(--navy-950)` and `var(--text-primary)` respectively

## Non-obvious Decisions

- **No build step**: Netlify deploys the repo root as a static site. This avoids Angular CLI complexity while preserving the module structure the user requested.
- **Global AppData**: Simulates Angular services — a single source of truth. In production, replace with Netlify Functions API calls.
- **print() for PDF export**: Transcript/certificate "download" calls `window.print()`. For production, integrate a PDF library or server-side generation via Netlify Functions.
- **Grade scale**: O/A+/A/B+/B/C/F on a 10-point system (matches Indian university standard VTU/Anna University pattern).

## Extending to Real Backend

1. Create Netlify Functions in `netlify/functions/` for CRUD operations
2. Use Netlify Database (Postgres) for persistent exam/marks data
3. Replace `AppData.*` direct mutations with `fetch('/api/...')` calls
4. Add Netlify Identity for role-based access (admin, faculty, student)
