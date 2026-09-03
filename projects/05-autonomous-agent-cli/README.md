# Project #5: Autonomous Sandboxed Coding & Research Agent (Capstone Flagship)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 English version above

Production-grade autonomous software engineering agent inspired by Claude Code, OpenHands, and Antigravity architecture.

## Overview & Architecture

```
                 ┌───────────────────────────┐
                 │    Frontier LLM Engine    │
                 │ (OpenAI Tool Calling API) │
                 └─────────────┬─────────────┘
                               │ Structured Tool Calls
                               ▼
                 ┌───────────────────────────┐
                 │    Agent Runtime Core     │
                 │ (ReAct Loop + Telemetry)  │
                 └─────────────┬─────────────┘
                               │
       ┌───────────────────────┼───────────────────────┐
       ▼                       ▼                       ▼
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│ Filesystem  │         │ Shell Exec  │         │ Git Version │
│ (Sandboxed) │         │ (Guardrails)│         │   Control   │
└──────┬──────┘         └──────┬──────┘         └──────┬──────┘
       │                       │                       │
       └───────────────────────┼───────────────────────┘
                               ▼
                 ┌───────────────────────────┐
                 │  Automated Test Discovery │
                 │      (pytest / unit)      │
                 └─────────────┬─────────────┘
                               │ Structured Observation
                               ▼
                 ┌───────────────────────────┐
                 │ Persistent Session Trace  │
                 │  (execution_trace.json)   │
                 └───────────────────────────┘
```

## Key Engineering Features

- **Security & Sandbox Isolation**: Strict path resolution preventing `../` directory traversal outside `workspace/`. Destructive system shell commands are filtered via a security blocklist.
- **6 Engineering Tools**:
  1. `list_dir`: Directory inspection with file sizes and types.
  2. `read_file`: Line-numbered safe file reading.
  3. `write_file`: File creation and atomic modification.
  4. `run_command`: Structured execution returning `exit_code`, `duration_ms`, `stdout`, and `stderr`.
  5. `git_action`: Version control management (`init`, `status`, `diff`, `commit`).
  6. `run_tests`: Test runner executing `pytest` or Python unit tests with structured failure reports.
- **Self-Correction Loop**: The agent observes test execution failures (e.g. `ZeroDivisionError`), extracts the traceback, applies targeted code patches, re-verifies, and creates a Git commit upon success.
- **Thinking Budget Control**: Supports `--thinking fast` (System 1) and `--thinking deep` (System 2 extended reasoning).
- **Telemetry & Trace Persistence**: Tracks token usage, cost ($ USD), and persists complete execution logs into `workspace/execution_trace.json`.

## Quick Start

```bash
cd projects/05-autonomous-agent-cli
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env

# Run Full Autonomous Demo (Tests, Patch, Git Commit, Trace)
python agent.py --demo --thinking deep

# Run Live Mode with OpenAI API (Set OPENAI_API_KEY in .env)
python agent.py "Create a math utilities package with 100% test coverage"
```

---

## Русская версия

Флагманский проект-кульминация: автономный агент программной инженерии, работающий в изолированной песочнице с инструментами Git, тестирования и самокоррекции.

### Ключевые возможности
- **Изолированная песочница и безопасность**: защита от выхода за пределы рабочей директории через `../` (Path Traversal) и блокировка опасных системных shell-команд.
- **6 инженерных инструментов**: `list_dir`, `read_file`, `write_file`, `run_command` (со структурированным JSON-выводом), `git_action` (init, status, diff, commit) и `run_tests` (запуск `pytest`).
- **Петля самокоррекции**: обнаружение сбоя тестов, диагностика трейсбека, применение патча, повторная верификация и фиксация изменений коммитом в Git.
- **Управление бюджетом мышления**: режимы `--thinking fast` (быстрый) и `--thinking deep` (глубокий архитектурный анализ).
- **Телеметрия и сохранение сессии**: подсчет токенов и затрат в USD, сохранение полного отчета в `workspace/execution_trace.json`.

### Быстрый старт
```bash
cd projects/05-autonomous-agent-cli
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

# Запуск демонстрационного цикла (тесты, исправление бага, коммит в Git):
python agent.py --demo --thinking deep

# Боевой запуск с OpenAI API:
python agent.py "Создать модуль валидации email с юнит-тестами"
```
