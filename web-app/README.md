# AI Roadmap 2026 — Interactive Web Application

An interactive, responsive single-page web dashboard for tracking progress across the **Full AI Roadmap for Enthusiasts & Builders (2026 Edition)**.

🌐 **Live Deployment:** [alevoldon.github.io/full_roadmap_ai_enthusiast_2026](https://alevoldon.github.io/full_roadmap_ai_enthusiast_2026/)

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 + PostCSS
- **Animations:** Framer Motion 12
- **State & Persistence:** React Context + `localStorage` & `sessionStorage` (with JSON Export/Import)
- **Deployment:** GitHub Pages via automated GitHub Actions workflow

## Features

- **Interactive Path Selector:** Track progress across 3 learning pathways (Beginner, Developer, Money).
- **Milestone Checkboxes:** Full keyboard accessibility (`Space`/`Enter`) and screen reader support.
- **5 Starter Projects Tracker:** Directly jump to code templates in the repo with XP gain mechanics.
- **2026 Core Tech Stack:** Verified model categories (Frontier Reasoning, Autonomous CLI, Fast Models, MCP 2.0).
- **Progress Export & Import:** Full JSON backup and restore functionality.
- **Bilingual Interface:** Instant seamless switching between English (`en`) and Russian (`ru`).
- **AI Navigator Widget:** Built-in guidance with optional live API connection (Groq / Gemini) and thinking budget toggle.

## Development & Build

```bash
# Install dependencies
npm install

# Start local dev server (default: http://localhost:5173/)
npm run dev

# Run ESLint validation
npm run lint

# Compile production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```
