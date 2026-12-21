# AI Roadmap 2027 — Project Memory & Agent Rules

This file is the canonical project memory and engineering contract for coding agents working in `full_roadmap_ai_enthusiast_2027`.

## Repository Map

- `README.md` / `README.ru.md` — Primary English and Russian roadmap entrypoints (keep concise, engineering-first, no hype or emoji clutter).
- `lessons/01-beginner/`, `lessons/02-developer/`, `lessons/03-monetization/` — Bilingual (RU + EN) hands-on curriculum lessons (15 total — 5 per track).
- `projects/01..06/` — 6 standalone Python starter projects. Every project MUST support offline zero-key execution (`--demo` or offline fallback) alongside Live API mode.
- `web-app/` — Interactive React 19 + Vite 8 + Tailwind v4 dashboard deployed to GitHub Pages (`https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/`).
- `tests/test_projects_smoke.py` — Automated pytest smoke tests for all 6 starter projects (runs in `.github/workflows/ci-projects.yml`).
- `.agents/` — Workspace skills (`skills/*/SKILL.md`) and lifecycle safety hooks (`hooks.json`).

## Current Model Defaults (Verified: December 2026)

Never introduce deprecated or retired model IDs (`gpt-4o-mini`, `claude-3-7-sonnet-*`, `gemini-2.5-flash`).
- **OpenAI (fast default):** `gpt-6-luna` ($0.10 / $0.50 per 1M tokens)
- **Anthropic (Sonnet default):** `claude-sonnet-5-5` ($2.00 / $10.00 per 1M tokens)
- **Google Gemini (Flash default):** `gemini-3.6-flash` ($0.75 / $3.75 per 1M tokens)

## Verification Commands

Before committing changes, run the relevant checks:
- Python projects: `pytest -v tests/test_projects_smoke.py`
- Web app: `cd web-app && npm run lint && npm run build && npm audit`

## Security & Git Hygiene

- Never commit `.env` files, real API keys, tokens, or SQLite `.db` files.
- Keep commit messages in English using Conventional Commits (`feat`, `fix`, `docs`, `chore`, `refactor`, `ci`).
