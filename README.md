# VectorPath — AI Engineering Roadmap 2027

![AI Roadmap 2027 Cover](assets/cover.jpg)

[Русская версия](README.ru.md) | [English](README.md)

A practical, project-driven curriculum for building production AI systems: from LLM APIs and Context Engineering to RAG, FastMCP servers, multi-agent orchestration, evals, and autonomous coding agents.

---

## Quick Start

- **[Interactive Dashboard](https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/)** — 15 guided lessons with progressive hints, 6 starter projects, progress export, and a free downloadable PNG certificate
- **New to LLMs?** Start with [Track 1: Foundations](#1-foundations-context-engineering--tools)
- **Software developer?** Jump to [Track 2: Agents & Data](#2-developer-agents-rag--mcp)
- **Shipping a product?** Go to [Track 3: Production & Monetization](#3-production-evals-security--monetization)

Each project works in two modes:
- **Live API mode:** real calls to OpenAI, Anthropic, or Gemini using keys in `.env`.
- **Offline demo (`--demo`):** runs locally with zero API keys to inspect the full architecture, tool loops, tests, and Git workflow.

---

## 1. Foundations: Context Engineering & Tools

**Goal:** Understand how modern LLMs behave and orchestrate them reliably without heavy boilerplate.

**Topics:**
- **LLM Fundamentals:** tokenization, context windows, temperature, structured outputs.
- **Context Engineering & Agent Skills:** reasoning budgets (Thinking Budget / `reasoning_effort`), modular `SKILL.md` instructions, tool calling.
- **Core Tools:** ChatGPT (`GPT-6` / `GPT-6 Luna`), Claude (`Claude Sonnet 5.5`, Claude Code CLI), Gemini (`Gemini 3.6 Flash` / `Gemini 4`, Google AI Studio).
- **Lessons (5):** [`lessons/01-beginner/`](lessons/01-beginner/)

### Project 1: Smart Content Factory
Turn one raw idea into five publish-ready formats (summary, Telegram post, X thread, newsletter, 60-second video script) with tone presets, retries, and token cost telemetry.

- Starter code: [`projects/01-content-factory/`](projects/01-content-factory/)
- Run demo: `python projects/01-content-factory/content_factory.py "AI Agents 2027" --demo --tone technical`

---

## 2. Developer: Agents, RAG & MCP

**Goal:** Build grounded systems connected to external data and local/remote tools.

**Topics:**
- **Backend & SDKs:** Python 3.12+ (FastAPI), PydanticAI, LangGraph, OpenAI SDK.
- **Model Context Protocol (MCP 2026-07):** local `stdio` servers and remote `Streamable HTTP` with Bearer/OAuth auth.
- **RAG & Retrieval:** chunking, hybrid search, pgvector (Supabase), Qdrant, citations.
- **Lessons (5):** [`lessons/02-developer/`](lessons/02-developer/)

### Project 2: Second Brain Telegram Bot + FastMCP Server
A grounded RAG Telegram bot answering strictly from local Markdown/PDF documents with citations, paired with a FastMCP server enforcing path-traversal protection.

- Starter code: [`projects/02-telegram-mcp/`](projects/02-telegram-mcp/)
- Run demo: `python projects/02-telegram-mcp/bot.py --demo "What is RAG?"`

---

## 3. Production: Evals, Security & Monetization

**Goal:** Turn agent prototypes into measurable, secure, profitable software.

**Topics:**
- **UI & AI Integration:** React 19, Next.js 16, Tailwind v4, Vercel AI SDK 7.
- **Unit Economics:** Semantic Routing, provider prompt caching, backend vector cache.
- **Evals & Observability:** golden datasets, deterministic assertions, LLM-as-a-Judge, OpenTelemetry / Langfuse traces.
- **Agentic Security:** sandboxed execution (Docker / E2B), Human-in-the-Loop approval gates, indirect prompt-injection defense.
- **Billing & Auth:** verified Stripe Webhooks, per-user token metering, rate limiting.
- **Lessons (5):** [`lessons/03-monetization/`](lessons/03-monetization/)

### Project 3: B2B Micro-SaaS
AI contract generator with SQLite auth, cosine vector semantic caching, token stats, and signed Stripe webhook handling.

- Starter code: [`projects/03-micro-saas/`](projects/03-micro-saas/)

### Project 4: Multi-Agent Orchestrator
Planner, Executor, and Reviewer agents running a self-correcting feedback loop until quality checks pass.

- Starter code: [`projects/04-multi-agent-orchestrator/`](projects/04-multi-agent-orchestrator/)

### Project 5 (Capstone): Autonomous Sandboxed CLI Coding Agent + Evals
A terminal coding agent inside an isolated workspace with 6 tools (`list_dir`, `read_file`, `write_file`, `run_command`, `git_action`, `run_tests`), path-traversal protection, test-driven self-correction, `execution_trace.json`, and an automated eval suite (`eval_runner.py`).

- Starter code: [`projects/05-autonomous-agent-cli/`](projects/05-autonomous-agent-cli/)
- Run demo + eval: `python projects/05-autonomous-agent-cli/agent.py --demo && python projects/05-autonomous-agent-cli/eval_runner.py`

### Project 6 (Bonus): Realtime Multimodal Voice & Vision Agent
A multimodal operations copilot combining voice/screen context with read-only telemetry tools and a Human-in-the-Loop (HITL) approval gate for high-impact actions (`deploy_release`, `send_invoice`).

- Starter code: [`projects/06-realtime-multimodal-agent/`](projects/06-realtime-multimodal-agent/)
- Run demo: `python projects/06-realtime-multimodal-agent/agent_live.py --demo`

---

## Core Stack (Verified: December 2026)

| Layer | Technologies |
| --- | --- |
| **Frontier Reasoning** | OpenAI GPT-6 / GPT-6.3, Claude Sonnet 5.5 / Opus 5.5, Gemini 4 / 3.8 Flash, DeepSeek-V4.1-Flash |
| **Fast / High-Throughput** | Gemini 3.6 Flash, GPT-6 Luna, Llama 4 (Scout / Maverick), Qwen4 |
| **Coding Agents** | Claude Code CLI, Cursor Agent, Antigravity, OpenHands |
| **Protocols & Orchestration** | MCP (`2026-07` / Streamable HTTP), LangGraph, PydanticAI, Vercel AI SDK 7 |
| **Backend & Vector Stores** | Python 3.12+ / FastAPI, pgvector (Supabase), Qdrant |
| **Frontend** | React 19, Next.js 16, Tailwind v4 |

---

## Verification & Tests

Run the offline smoke-test suite across all 6 starter projects:

```bash
pip install pytest python-dotenv
pytest -v tests/test_projects_smoke.py
```

---

## Contributing

Contributions, bug fixes, and new practical examples are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

