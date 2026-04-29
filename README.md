# ExamFlow — Exam Scheduling & Result Processing System

A comprehensive academic management system for automating exam timetable creation, room and invigilator allocation, conflict detection, digital mark entry, grade calculation, and result publishing.

## Features

| Module | Description |
|---|---|
| **Dashboard** | Overview of all exams, GPA statistics, grade distribution, and quick actions |
| **Exam Timetable** | Create/edit exam schedules with list and calendar views |
| **Room Allocation** | Visual room booking with capacity tracking and availability |
| **Invigilator Management** | Faculty duty assignment with load balancing and auto-assign |
| **Conflict Detection** | Automated detection of room clashes, student clashes, and invigilator conflicts |
| **Mark Entry** | Digital mark entry with real-time validation, grade auto-calculation |
| **Grades & GPA** | 10-point GPA system with per-student grade sheets |
| **Reports & Transcripts** | Generate official transcripts, result sheets, and certificates |
| **Notifications** | Bulk alerts to students, faculty, and parents via email/SMS |

## Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+) — Angular-style SPA architecture with a custom router
- **Fonts**: Crimson Pro (display), DM Sans (body), DM Mono (code/data)
- **Deployment**: Netlify (static hosting, zero build step)
- **Storage**: In-memory application state (easily extendable to Netlify Database)

## Running Locally

```bash
# No build step required — open directly in browser
open index.html

# Or use any static server
npx serve .
# Then visit http://localhost:3000

# With Netlify CLI (recommended for local feature emulation)
netlify dev
# Visit http://localhost:8888
```

## Project Structure

```
/
├── index.html              # App shell with sidebar + navigation
├── netlify.toml            # Netlify configuration
├── styles/
│   └── main.css            # Full design system (CSS variables, components)
└── scripts/
    ├── data.js             # Mock data + grade/GPA helpers
    ├── app.js              # Toast, modal, global utilities
    ├── router.js           # Client-side SPA router
    └── pages/
        ├── dashboard.js    # Dashboard page
        ├── timetable.js    # Exam timetable (list + calendar views)
        ├── rooms.js        # Room allocation
        ├── invigilators.js # Faculty duty roster
        ├── conflicts.js    # Conflict detection & resolution
        ├── markentry.js    # Digital mark entry with validation
        ├── grades.js       # Grades & GPA calculation
        ├── reports.js      # Transcripts & document generation
        └── notifications.js # Notification center + bulk send
```
