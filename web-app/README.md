# AI Roadmap 2027 — Interactive Web Application

Interactive React dashboard for tracking progress across **AI Roadmap 2027 — From Zero to Builder**.

Live deployment: https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 + PostCSS
- **Icons & Motion:** Lucide React + Framer Motion 12 + Canvas 3D Node Graph
- **State & Persistence:** React Context + `localStorage` & `sessionStorage` (with JSON Export/Import)
- **Deployment:** GitHub Pages via GitHub Actions

## Features

- **3 Learning Tracks (9 Interactive Lessons):** Beginner, Developer, and Monetization/Production with code snippets and checklists.
- **6 Hands-on Projects Tracker:** XP counter (`Earned / Total XP`) and 1-click copy for `--demo` CLI commands.
- **Interactive 3D Hero Lattice & Tilt Cards:** 60 fps canvas 3D projection with pointer parallax and `prefers-reduced-motion` support.
- **Keyboard Shortcuts:** `Ctrl+K` / `/` to focus search, `Escape` to close modals.
- **Bilingual UI (EN / RU):** Instant language switching plus built-in AI Navigator widget (offline or Live Groq/Gemini API).

## Development & Build

```bash
npm install
npm run dev      # Local dev server (http://localhost:5173/full_roadmap_ai_enthusiast_2027/)
npm run lint     # ESLint validation
npm run build    # Production build to dist/
npm run preview  # Preview production build locally
```

