---
name: add-roadmap-project
description: >-
  Step-by-step runbook for adding a new starter project to AI Roadmap 2027.
  Use when the user asks to create or register a new numbered project in projects/,
  wire it into the READMEs, interactive web-app dashboard, AI Navigator, and pytest smoke tests.
---

# Add a New Roadmap Project

Follow these steps whenever adding a new starter project (e.g., `projects/07-.../`):

## 1. Create the Starter Template
Create `projects/<NN>-<slug>/` containing:
- Main entrypoint script supporting both `--demo` (zero API keys) and Live API mode.
- `.env.example` with current verified model defaults (`gpt-6-luna`, `claude-sonnet-5-5`, `gemini-3.6-flash`).
- `requirements.txt` listing only packages actually imported by the script.
- `README.md` with concise architecture notes and exact `--demo` / Live quick-start commands.

## 2. Register Across Documentation
- Add the project entry and `--demo` command to both `README.md` and `README.ru.md`.

## 3. Sync the Interactive Web App (`web-app/`)
- Add the project to `initialProjects` in `web-app/src/data/content.js` with bilingual `title` / `description`, `xp`, `url`, and `demoCmd` (no emojis; use Lucide badge types if needed).
- Update project counts and knowledge in `web-app/src/components/AIMentorWidget.jsx`, `ProgressDashboard.jsx`, `Achievements.jsx`, and `App.jsx` hero metrics.

## 4. Add Automated Smoke Test
- Add a zero-key `--demo` smoke test in `tests/test_projects_smoke.py`.
- If the project requires a new Python runtime package in `--demo` mode, add it to `.github/workflows/ci-projects.yml`.

## 5. Verify Everything
```bash
pytest -v tests/test_projects_smoke.py
cd web-app && npm run lint && npm run build
```
