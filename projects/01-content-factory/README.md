# Project #1: Smart Content Factory

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 English version above

Turn one idea into five publish-ready content formats using the OpenAI API.

## Success Criteria

- Input: a single topic or idea (CLI argument or prompt)
- Output: 5 formats saved to `output/` — no manual editing required
  1. **Summary** — 2–3 paragraph overview
  2. **Twitter thread** — 5–7 tweets
  3. **LinkedIn post** — professional tone, 150–300 words
  4. **Newsletter** — email-ready with subject line
  5. **Video script** — 60-second hook + talking points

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