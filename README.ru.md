# VectorPath — Дорожная карта ИИ-инженера 2027

![Обложка Дорожной карты ИИ 2027](assets/cover.jpg)

[Русская версия](README.ru.md) | [English](README.md)

Практическая программа по созданию коммерческих ИИ-систем: от LLM API и Context Engineering до RAG, FastMCP-серверов, мультиагентной оркестрации, авто-оценки (Evals) и автономных coding-агентов.

---

## Быстрый старт

- **[Интерактивная панель](https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/)** — 15 пошаговых уроков с подсказками, 6 стартовых проектов, экспорт прогресса и бесплатный PNG-сертификат
- **Новичок в LLM?** Начните с [Трека 1: Основы](#1-основы-context-engineering-и-инструменты)
- **Есть опыт разработки?** Переходите к [Треку 2: Агенты, RAG и MCP](#2-разработчик-агенты-rag-и-mcp)
- **Запускаете продукт?** Смотрите [Трек 3: Production и монетизация](#3-production-evals-безопасность-и-монетизация)

Каждый проект поддерживает два режима:
- **Live API:** реальные вызовы OpenAI, Anthropic или Gemini по ключам из `.env`.
- **Офлайн-демо (`--demo`):** запускается локально без API-ключей и показывает полную архитектуру, вызовы инструментов, тесты и работу с Git.

---

## 1. Основы: Context Engineering и инструменты

**Цель:** понять механику современных LLM и научиться надёжно управлять ими без лишнего шаблонного кода.

**Темы:**
- **База LLM:** токенизация, контекстные окна, температура, структурированный вывод (Structured Outputs).
- **Context Engineering и Agent Skills:** бюджет рассуждений (Thinking Budget / `reasoning_effort`), модульные навыки `SKILL.md`, tool calling.
- **Инструменты:** ChatGPT (`GPT-6` / `GPT-6 Luna`), Claude (`Claude Sonnet 5.5`, Claude Code CLI), Gemini (`Gemini 3.6 Flash` / `Gemini 4`, Google AI Studio).
- **Уроки (5):** [`lessons/01-beginner/`](lessons/01-beginner/)

### Проект 1: Умная фабрика контента
Превращает одну идею в пять форматов (саммари, пост в Telegram, тред в X, рассылка, сценарий на 60 секунд) с пресетами тональности, ретраями и телеметрией стоимости токенов.

- Исходники: [`projects/01-content-factory/`](projects/01-content-factory/)
- Запуск демо: `python projects/01-content-factory/content_factory.py "AI Agents 2027" --demo --tone technical`

---

## 2. Разработчик: Агенты, RAG и MCP

**Цель:** собирать системы с опорой на реальные данные и безопасным доступом к локальным и удалённым инструментам.

**Темы:**
- **Бэкенд и SDK:** Python 3.12+ (FastAPI), PydanticAI, LangGraph, OpenAI SDK.
- **Model Context Protocol (MCP 2026-07):** локальные `stdio`-серверы и удалённый `Streamable HTTP` с Bearer/OAuth-авторизацией.
- **RAG и поиск:** чанкинг, гибридный поиск, pgvector (Supabase), Qdrant, цитирование источников.
- **Уроки (5):** [`lessons/02-developer/`](lessons/02-developer/)

### Проект 2: Telegram-бот «Второй мозг» + FastMCP-сервер
RAG-бот, отвечающий строго по вашим Markdown/PDF-документам со ссылками на источники, в связке с FastMCP-сервером и защитой от Path Traversal.

- Исходники: [`projects/02-telegram-mcp/`](projects/02-telegram-mcp/)
- Запуск демо: `python projects/02-telegram-mcp/bot.py --demo "What is RAG?"`

---

## 3. Production: Evals, безопасность и монетизация

**Цель:** довести агентный прототип до измеримого, защищённого и окупаемого сервиса.

**Темы:**
- **Фронтенд и AI SDK:** React 19, Next.js 16, Tailwind v4, Vercel AI SDK 7.
- **Юнит-экономика:** Semantic Routing, provider prompt caching и векторный кэш на бэкенде.
- **Evals и Observability:** golden datasets, детерминированные проверки, LLM-as-a-Judge, трассировка OpenTelemetry / Langfuse.
- **Безопасность агентов:** изолированные песочницы (Docker / E2B), Human-in-the-Loop подтверждения, защита от indirect prompt injection.
- **Биллинг и авторизация:** верифицированные вебхуки Stripe, учёт токенов на пользователя, rate limiting.
- **Уроки (5):** [`lessons/03-monetization/`](lessons/03-monetization/)

### Проект 3: B2B Микро-SaaS
ИИ-генератор юридических договоров с SQLite-авторизацией, векторным семантическим кэшем, статистикой токенов и проверкой подписи Stripe-вебхуков.

- Исходники: [`projects/03-micro-saas/`](projects/03-micro-saas/)

### Проект 4: Мультиагентный оркестратор
Связка агентов Планировщика, Исполнителя и Ревьюера с самокоррекцией до прохождения критериев качества.

- Исходники: [`projects/04-multi-agent-orchestrator/`](projects/04-multi-agent-orchestrator/)

### Проект 5 (Флагман): Автономный CLI-агент кодинга + Evals
Терминальный агент в изолированной песочнице с 6 инструментами (`list_dir`, `read_file`, `write_file`, `run_command`, `git_action`, `run_tests`), защитой от Path Traversal, самокоррекцией по падению тестов, сохранением `execution_trace.json` и авто-оценкой (`eval_runner.py`).

- Исходники: [`projects/05-autonomous-agent-cli/`](projects/05-autonomous-agent-cli/)
- Запуск демо + eval: `python projects/05-autonomous-agent-cli/agent.py --demo && python projects/05-autonomous-agent-cli/eval_runner.py`

### Проект 6 (Бонус): Realtime мультимодальный Voice & Vision агент
Операционный копайлот для голоса и скриншотов с безопасными read-only инструментами и Human-in-the-Loop (HITL) шлюзом для опасных действий (`deploy_release`, `send_invoice`).

- Исходники: [`projects/06-realtime-multimodal-agent/`](projects/06-realtime-multimodal-agent/)
- Запуск демо: `python projects/06-realtime-multimodal-agent/agent_live.py --demo`

---

## Основной стек (актуализация: декабрь 2026)

| Слой | Технологии |
| --- | --- |
| **Frontier Reasoning** | OpenAI GPT-6 / GPT-6.3, Claude Sonnet 5.5 / Opus 5.5, Gemini 4 / 3.8 Flash, DeepSeek-V4.1-Flash |
| **Быстрые модели** | Gemini 3.6 Flash, GPT-6 Luna, Llama 4 (Scout / Maverick), Qwen4 |
| **Терминальные агенты** | Claude Code CLI, Cursor Agent, Antigravity, OpenHands |
| **Протоколы и оркестрация** | MCP (`2026-07` / Streamable HTTP), LangGraph, PydanticAI, Vercel AI SDK 7 |
| **Бэкенд и векторные БД** | Python 3.12+ / FastAPI, pgvector (Supabase), Qdrant |
| **Фронтенд** | React 19, Next.js 16, Tailwind v4 |

---

## Проверка и тесты

Запуск офлайн smoke-тестов по всем 6 проектам:

```bash
pip install pytest python-dotenv
pytest -v tests/test_projects_smoke.py
```

---

## Участие в развитии

Пул-реквесты, исправления и новые практические кейсы приветствуются — подробности в [CONTRIBUTING.md](CONTRIBUTING.md).

