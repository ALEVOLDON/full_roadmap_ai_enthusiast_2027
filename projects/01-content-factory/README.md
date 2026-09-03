# Project #1: Smart Content Factory

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 English version above

Turn one idea into five publish-ready content formats using the OpenAI API.

## Success Criteria

- Input: a single topic or idea (CLI argument or prompt)
- Output: 5 formats saved to `output/` — ready to copy-paste:
  1. **Executive Summary** (`01_summary.md`) — 3 actionable bullet takeaways
  2. **Telegram Post** (`02_telegram_post.md`) — engaging post with emojis & call-to-action
  3. **Twitter / X Thread** (`03_twitter_thread.md`) — 5-tweet punchy insight thread
  4. **Newsletter Edition** (`04_newsletter.md`) — 300-word email with subject line
  5. **Video Script** (`05_video_script.md`) — 60-second visual cues & hook

## Key Features & Production Engineering

- **Real Multi-Provider Support**: Calls real APIs for OpenAI (`gpt-4o-mini`), Anthropic Claude (`claude-3-7-sonnet`), and Google Gemini (`gemini-2.5-flash`).
- **Telemetry & Cost Tracking**: Calculates exact input/output tokens and estimated dollar cost per generation pass.
- **Resilience**: Exponential backoff retries handling network blips and rate limits.
- **Tone Presets**: Standard, Casual, Corporate, and Technical presets.
- **Instant Demo Verification**: Run `--demo` to test the pipeline without external API keys.

## Quick Start

```bash
cd projects/01-content-factory
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env

# Live execution with API key
python content_factory.py "Autonomous AI agents in 2026" --provider claude --tone technical

# Or offline demo verification
python content_factory.py "Autonomous AI agents in 2026" --demo
```

Results appear in `output/` alongside a full telemetry summary.

---

## Русская версия

Превратите одну идею в пять готовых форматов контента с помощью OpenAI API.

### Критерий успеха

- Вход: одна тема или идея
- Выход: 5 форматов в папке `output/` без ручной правки

### Быстрый старт

```bash
cd projects/01-content-factory
python -m venv .venv
.venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env          # добавьте ключи OpenAI / Claude / Gemini

# Боевой запуск через API
python content_factory.py "ИИ-агенты в 2026 году" --provider claude --tone technical

# Или офлайн демо-проверка без API-ключей
python content_factory.py "ИИ-агенты в 2026 году" --demo
```