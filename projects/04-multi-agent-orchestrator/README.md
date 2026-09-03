# Project #4: Autonomous Multi-Agent Orchestrator

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 English version above

Production-grade autonomous multi-agent state machine where three specialized LLM agents (**Planner**, **Executor**, and **Reviewer**) collaborate iteratively to decompose, draft, critique, and verify complex technical systems.

## Key Features & Production Engineering

- **Dynamic Goal Decomposition**: The Planner analyzes arbitrary input goals and formulates a 4-milestone roadmap tailored specifically to the project's technical domain.
- **Strict Multi-Criteria Review**: The Reviewer audits drafts against 4 engineering dimensions: Functional Completeness, Fault-Tolerance/Retries, Security Guardrails, and Observability/Telemetry.
- **Autonomous Feedback Loop**: If gaps are detected, actionable remediation items are passed back to the Executor for dynamic revision in the next iteration.
- **Dual-Mode Execution**: Supports live OpenAI API calls (using structured JSON outputs) or an intelligent dynamic offline heuristic engine when no API keys are configured.

## Architecture

```
User Goal ---> [ Planner Agent ] (Decomposes goal into strategic milestones)
                     |
                     v
             [ Executor Agent ] <---+
                     |              | Actionable Remediations
                     v              | (Iteration N+1)
             [ Reviewer Agent ] ----+
                     | (Score >= 0.85 & Passed)
                     v
             Verified Production Output
```

## Quick Start

```bash
cd projects/04-multi-agent-orchestrator
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env

# Run orchestrator with any custom goal
python orchestrator.py "Build an automated crypto trading bot with risk limits"

# Or another goal
python orchestrator.py "Build a B2B SaaS legal document generator with Stripe"
```

---

## Русская версия

Автономная мультиагентная система оркестрации, где 3 специализированных ИИ-агента (**Планировщик**, **Исполнитель**, **Ревьюер**) взаимодействуют в цикле с обратной связью для решения сложных инженерных задач.

### Ключевые возможности
- **Динамическая декомпозиция цели**: Планировщик анализирует любую переданную цель и формирует адаптированный пошаговый план.
- **Многокритериальная оценка**: Ревьюер проверяет решение по 4 критериям (функциональность, отказоустойчивость и ретраи, безопасность, наблюдаемость и метрики).
- **Цикл доработки (Feedback Loop)**: Замечания ревьюера динамически передаются исполнителю для исправления в следующей итерации.
- **Двойной режим работы**: Поддержка как боевого OpenAI API с JSON Schema, так и динамического эвристического офлайн-движка.

### Быстрый старт
```bash
cd projects/04-multi-agent-orchestrator
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

# Запуск с произвольной целью
python orchestrator.py "Спроектировать систему автоматического криптотрейдинга с контролем рисков"
```
