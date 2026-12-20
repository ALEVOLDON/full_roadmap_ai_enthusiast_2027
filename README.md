# 🚀 AI Roadmap 2026–2027 — From Zero to Builder (2027 Edition)

![AI Roadmap 2026 Cover](assets/cover.jpg)

🇷🇺 [Русская версия](README.ru.md) | 🇺🇸 [English version](README.md)

🔥 **Stop wasting time on useless AI courses.**  
This roadmap shows how to build real AI products in 2026–2027 — step by step.

---

## ⚡ START HERE

Don't know where to begin? Eliminate analysis paralysis:

- 🖥️ **[Interactive Dashboard](https://alevoldon.github.io/full_roadmap_ai_enthusiast_2026/)** — track your progress, steps, and projects
- 🟢 **Beginner?** → Start with the [Beginner Path](#1-beginner-path-fundamentals-and-tools)
- 🟡 **Have coding experience?** → Jump straight to the [Developer Path](#2-developer-path-agents-and-data)
- 💰 **Want to launch a product?** → Go directly to the [Money Path](#3-money-path-product-and-market)

> **Important:** Do not skip the projects. They are your primary output. **Build > Learn.**

---

## 🟢 1. BEGINNER PATH: Fundamentals and Tools
**Goal:** Understand the capabilities of LLMs and learn how to orchestrate them without writing complex code.

### Step 1: AI Literacy
- **LLM Basics:** How tokens, context windows, and temperature work.
- **Context Engineering & Agent Skills:** Understanding reasoning models (Thinking Budget, modular `SKILL.md` skills, Structured Outputs, tool calling).
- **Tools:** ChatGPT (GPT-6 / GPT-6 Luna), Claude (Claude Sonnet 5.5, Artifacts / Claude Code CLI), Gemini (Gemini 3.6 Flash / Gemini 4 / Google AI Studio), v0.dev.

### 🧪 PROJECT #1: "Smart Content Factory"
**Why it matters:** 👉 This is the foundation for automating marketing, SMM, and content agencies.
**Task description:** Build a system that takes a single idea and transforms it into 5 different content formats (Summary, Telegram post, Twitter thread, email newsletter, video script).
*Success criteria: The system outputs ready-to-publish content that requires no manual editing.*

📁 **Starter template:** [`projects/01-content-factory/`](projects/01-content-factory/)

---

## 🟡 2. DEVELOPER PATH: Agents and Data
**Goal:** Create autonomous systems that can work with external data.

### Step 1: API & Frameworks
- **Backend:** Python (FastAPI) or Node.js.
- **AI Frameworks & Protocols:** PydanticAI, LangGraph, OpenAI SDK, **Model Context Protocol (MCP 2026-07: local `stdio` & remote Streamable HTTP)**.
- **RAG & Vector Search:** Vector Databases (Pinecone/Qdrant), pgvector (Supabase), hybrid search.

### 🧪 PROJECT #2: "Second Brain Telegram Bot + MCP Server"
**Why it matters:** 👉 This is the baseline for corporate assistants and smart knowledge search tools within companies.
**Task description:** A Telegram bot using RAG to answer questions strictly based on your files (PDFs/Links), coupled with a custom MCP server to connect the bot to your local file system or Notion.
*Success criteria: The bot does not hallucinate facts, referencing your documents and using MCP for access.*

📁 **Starter template:** [`projects/02-telegram-mcp/`](projects/02-telegram-mcp/)

---

## 💰 3. MONEY PATH: Product and Market
**Goal:** Turn code into a service that people are willing to pay for.

### Step 1: SaaS Architecture
- **UI & AI Integration:** Next.js 16 + Tailwind v4 + v0.dev + **Vercel AI SDK 7**.
- **Optimization & Routing:** Semantic Routing, provider prompt caching, and backend vector cache to protect SaaS margins.
- **Evals, Observability & Agentic Security:** Golden datasets, LLM-as-a-Judge, OpenTelemetry/Langfuse tracing, sandboxed execution (Docker/E2B), and Human-in-the-Loop approval gates.
- **Payments & Auth:** Stripe Webhooks + Clerk / SQLite token metering.
- 📚 **Track 3 Lessons:** [`lessons/03-monetization/`](lessons/03-monetization/)

### 🧪 PROJECT #3: "Micro-SaaS for Business"
**Why it matters:** 👉 This is your first working business in the cloud.
**Task description:** A full-featured web application that solves a narrow B2B problem (e.g., an AI-powered legal contract generator).
*Success criteria: Working UI, user authentication, semantic request caching, and a basic Stripe payment integration.*

📁 **Starter template:** [`projects/03-micro-saas/`](projects/03-micro-saas/)

### 🧪 PROJECT #4: "Multi-Agent Orchestrator"
**Why it matters:** 👉 Advanced multi-agent orchestration is the core pattern for complex 2026 AI systems.
**Task description:** An autonomous loop with Planner, Executor, and Reviewer agents collaborating to solve tasks.
*Success criteria: Self-correcting feedback loop between Planner, Executor, and Reviewer until output passes validation.*

📁 **Starter template:** [`projects/04-multi-agent-orchestrator/`](projects/04-multi-agent-orchestrator/)

### 👑 FLAGSHIP PROJECT #5 (CAPSTONE): "Autonomous Sandboxed CLI Coding Agent"
**Why it matters:** 👉 Software engineering in 2026 has transitioned to autonomous CLI agents (Claude Code / OpenHands / Antigravity) capable of repository navigation, test execution, bug self-correction, and Git commits.
**Task description:** A complete engineering agent inside a sandboxed workspace: 6 tools (`list_dir`, `read_file`, `write_file`, `run_command`, `git_action`, `run_tests`), anti-path-traversal protection, self-correction on test failures, and session persistence to `execution_trace.json`.
*Success criteria: The agent initializes Git, writes module code with unit tests, diagnoses failure tracebacks, applies self-correcting patches, verifies 100% test pass, and commits to Git.*

📁 **Starter template:** [`projects/05-autonomous-agent-cli/`](projects/05-autonomous-agent-cli/) *(includes automated [`eval_runner.py`](projects/05-autonomous-agent-cli/eval_runner.py))*

### 🎙️ BONUS PROJECT #6: "Realtime Multimodal Voice & Vision Agent"
**Why it matters:** 👉 In 2027, production agents go beyond text into real-time voice/vision copilots guarded by Human-in-the-Loop (HITL) approval policies.
**Task description:** A multimodal operations copilot handling voice/screen inputs, safe read-only telemetry tools, and HITL approval gates for high-impact actions (`deploy_release`, `send_invoice`).
*Success criteria: Safe read-only tools execute automatically while destructive actions pause for explicit human approval.*

📁 **Starter template:** [`projects/06-realtime-multimodal-agent/`](projects/06-realtime-multimodal-agent/)

---

## 🎯 RESULT
If you complete this curriculum:
- You will have **5 practical projects progressively engineered from working prototypes to production-ready grade**.
- You will master the full lifecycle of modern AI engineering: from LLM generation and grounded RAG to FastMCP servers, vector-cached Micro-SaaS, and a flagship autonomous coding agent with Git and Pytest.
- You will learn how to architect autonomous systems with self-correction, thinking budget controls, and telemetry budgeting.
- You will be equipped to tackle real business challenges, take high-value client contracts, or build your own AI startup.

**This is the journey of an AI Builder: from idea and sandbox to resilient production systems.**

---

## ❌ STOP DOING THIS
In 2026, those who build faster win over those who just know more. You do not need to:
- ❌ Study advanced mathematics for years.
- ❌ Take 50 theoretical courses in a row.
- ❌ Become a traditional ML researcher.

👉 **Build first. Learn what's missing later.**

---

## ⚖️ ARCHITECTURAL TIERS EXPLAINED
Each of the 5 starter projects is designed with a dual-tier execution architecture:
- **⚡ Live LLM Mode (Production API):** Connects to live frontier LLMs (OpenAI, Claude, Gemini), tool-calling APIs, and Stripe webhooks. Requires API keys in `.env`.
- **🧪 Guided Sandbox Demo (Zero-Dependency Walkthrough):** Runs locally without any API keys (`--demo`). Demonstrates agent loops, tool dispatch, test verification, and Git commits. Semantic search in demo mode uses TF-IDF cosine vector similarity to demonstrate mathematical principles cleanly without requiring gigabytes of dense neural model downloads.

---

## 🔥 CORE STACK 2027 EDITION (VERIFIED: DECEMBER 2026)
- **Frontier Reasoning:** OpenAI GPT-6 / GPT-6.3, Anthropic Claude Sonnet 5.5 / Opus 5.5, Google Gemini 4 / 3.8 Flash, DeepSeek-V4.1-Flash.
- **Fast & High-Throughput:** Gemini 3.6 Flash, GPT-6 Luna, Llama 4 (Scout / Maverick), Qwen4.
- **Autonomous CLI Agents:** Claude Code CLI, Cursor Agent, Antigravity, OpenHands.
- **Protocols:** Model Context Protocol (MCP 2026-07 / Streamable HTTP).
- **Orchestration & AI SDK:** LangGraph / PydanticAI / Vercel AI SDK 7.
- **Backend & Vector Stores:** Python 3.12+ / FastAPI, pgvector (Supabase), Qdrant.
- **Frontend:** React 19 / Next.js 16 + Tailwind v4.

---

## ⭐ SUPPORT
If this roadmap helped you save time:
- Give it a star ⭐
- Fork the repository
- Share it with a friend
- Contribute — see [CONTRIBUTING.md](CONTRIBUTING.md)

It helps grow the project and add new case studies.
