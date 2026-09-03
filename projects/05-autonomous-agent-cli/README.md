# Project #5: Autonomous CLI Coding & Research Agent

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 English version above

Build an autonomous software engineering CLI agent capable of reading/writing files, executing shell commands, running tests, and self-correcting errors.

---

## 🎯 Why It Matters

In 2026, the software development paradigm transitioned from conversational chat interfaces to **autonomous terminal agents** (Claude Code, Antigravity, Cursor Agent mode, OpenHands).

Key engineering patterns:
1. **ReAct Loop**: Reasoning + Action + Observation cycle until the goal passes acceptance tests.
2. **Test-Time Compute / Thinking Budget**: System 2 deep reasoning before taking irreversible actions.
3. **Tool Manifest & MCP Readiness**: Sandboxed tools for file system access, terminal execution, and API calls.
4. **Self-Correction**: Executing unit tests and automatically analyzing failures to revise solutions.

---

## ⚡ Quick Start

```bash
cd projects/05-autonomous-agent-cli
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
```

### Run Demo Mode (No API keys needed)
```bash
python agent.py --demo --thinking deep
```

### Run with Live LLM (OpenAI or compatible endpoint)
```bash
# Add your OPENAI_API_KEY to .env
python agent.py "Build a markdown to HTML converter with unit tests" --thinking deep
```

---

## 📁 Architecture

```
projects/05-autonomous-agent-cli/
├── agent.py               # Autonomous Agent loop with tool calling
├── requirements.txt       # Dependencies (openai, python-dotenv)
├── .env.example           # Environment configuration
└── workspace/             # Sandboxed workspace where the agent creates and tests code
```

---

## 🇷🇺 Русская версия

## Проект №5: Автономный CLI-агент кодинга и исследований

Создайте автономного терминального агента разработки, способного читать и писать файлы, запускать команды в шелле, прогонять тесты и самокорректироваться.

### Почему это важно в 2026 году

Эпоха простых чат-ботов завершилась. Фронтир 2026 года — это **автономные терминальные агенты** (Claude Code, Antigravity, Cursor Agent), которые:
- Получают задачу на естественном языке;
- Планируют шаги с использованием адаптивного бюджета размышлений (Extended Thinking);
- Вызывают инструменты (чтение/запись кода, запуск тестов);
- Проверяют вывод и вносят правки до успешного прохождения проверок.

### Быстрый запуск

```bash
cd projects/05-autonomous-agent-cli
python -m venv .venv
.venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env

# Демо-режим без API-ключей:
python agent.py --demo --thinking deep

# Боевой режим с API-ключом:
python agent.py "Создай скрипт парсинга JSON с автотестами"
```
