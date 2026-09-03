# Project #3: Micro-SaaS for Business (AI Legal Contract Generator)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 English version above

Production-ready B2B Micro-SaaS web service featuring real vector semantic caching, token balance metering, Stripe webhook integration, and an embedded single-page web dashboard.

## Key Features & Production Engineering

- **Real Vector Semantic Caching**: Computes normalized TF-IDF vector embeddings over contract requests and evaluates cosine similarity against SQLite cache store. Cache hits return in <10ms and cost 0 tokens.
- **Embedded Web Dashboard**: Interactive UI served at `http://localhost:8000/` allowing users to test generation, verify cache hits, copy markdown contracts, and inspect token balances.
- **Token Metering & Auth**: Header-based authentication (`X-API-Key: demo_key_123`) connected to SQLite database (`saas.db`) with automatic token deduction.
- **Stripe Webhook Listener**: Validates `Stripe-Signature` via `stripe.Webhook.construct_event` and automatically credits token balance upon successful checkout events.
- **Real LLM & Offline Legal Engine**: Integrates OpenAI API (`gpt-4o-mini`) when `OPENAI_API_KEY` is present, with procedural fallback ensuring 100% offline testability.

## Architecture

```
User Browser <--> Interactive Web UI (FastAPI HTMLResponse / Swagger /docs)
                         |
                         +--> FastAPI Backend (app/main.py)
                                  |-- SQLite DB (Users, Token Balances, Generation History)
                                  |-- Vector Semantic Cache (Cosine Similarity >= 0.88)
                                  |-- LLM Engine (OpenAI / Procedural Generator)
                                  |-- Stripe Webhook Listener (Signature Verification)
```

## Quick Start

```bash
cd projects/03-micro-saas
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env

# Run server
python app/main.py
```

1. Open `http://localhost:8000/` to test the interactive web interface.
2. Open `http://localhost:8000/docs` for the interactive Swagger OpenAPI documentation.

---

## Русская версия

Полнофункциональный B2B Микро-SaaS генератор юридических договоров с векторным семантическим кэшированием, биллингом токенов, вебхуками Stripe и встроенным веб-интерфейсом.

### Ключевые возможности
- **Настоящий семантический кэш**: расчет косинусного сходства векторных представлений промптов. Повторные запросы отдаются за <10 мс со скидкой 100% токенов.
- **Встроенный веб-интерфейс**: интерактивный дашборд прямо на `http://localhost:8000/` для тестирования генерации и проверки срабатывания кэша.
- **Биллинг и авторизация**: учет баланса токенов в SQLite по ключу (`X-API-Key`) с защитой от исчерпания лимита.
- **Обработчик вебхуков Stripe**: валидация сигнатуры вебхука и автоматическое пополнение баланса при оплате подписки.

### Быстрый старт
```bash
cd projects/03-micro-saas
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

# Запуск сервера
python app/main.py
```
Откройте `http://localhost:8000/` в браузере для работы с генератором или `http://localhost:8000/docs` для проверки Swagger API.
