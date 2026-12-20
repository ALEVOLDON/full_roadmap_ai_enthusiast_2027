---
name: refresh-ai-stack
description: >-
  Quarterly maintenance and release procedure for AI Roadmap 2027.
  Use when the user asks to audit whether models, SDKs, dependencies, or lessons are still up to date,
  or when preparing a fresh GitHub Release.
---

# Refresh AI Stack & Publish Release

Run this checklist when auditing the repository for freshness or preparing a new release:

## 1. Verify Current Frontier & Fast Models
Check official provider docs / web search for deprecations and exact API model IDs:
- OpenAI fast & flagship models (verify current default in `projects/*/`, `.env.example`, and `web-app/src/data/content.js`).
- Anthropic active Sonnet/Opus IDs.
- Google Gemini active Flash/Pro IDs and SDK/API guidance.
- Open-weight leaders (DeepSeek, Llama, Qwen) and web stack (Next.js, Vercel AI SDK, MCP spec).

## 2. Security & Dependency Audit
- Run `npm audit` and `npm outdated` inside `web-app/`; fix vulnerabilities with `npm audit fix`.
- Check Python `requirements.txt` files for unused or outdated packages and verify `mcp` SDK compatibility.
- Verify no `.env`, secrets, or `.db` files are tracked via `git ls-files`.

## 3. Code, UI & Docs Consistency
- Check that `README.md`, `README.ru.md`, `lessons/`, `web-app/src/data/content.js`, and `AIMentorWidget.jsx` agree on model names, endpoint paths, and project counts.
- Verify zero leftover UI emojis in `web-app/src/`.

## 4. Run Full Verification
```bash
pytest -v tests/test_projects_smoke.py
cd web-app && npm run lint && npm run build && npm audit
```

## 5. Release (When Requested)
- Push `main`, create an annotated semver tag (`git tag -a vX.Y.Z -m "..."`), push the tag, and publish via `gh release create`.
- Verify both GitHub Actions workflows (`Deploy to GitHub Pages` and `Projects Smoke Tests`) pass.
