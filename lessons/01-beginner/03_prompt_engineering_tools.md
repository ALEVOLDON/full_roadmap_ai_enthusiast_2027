# Урок 03: Context Engineering, Agent Skills и инструменты (2027)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Классический «промпт-инжиниринг» эволюционировал в **Context Engineering** — системную инженерию контекста и инструментов:
1. **Бюджет рассуждений (Reasoning Budget):** Модели вроде OpenAI GPT-6 / Claude Sonnet 5.5 / Gemini 4 могут рассуждать до того, как дать ответ. Вы настраиваете глубину размышлений (`thinking: { type: "enabled", budget_tokens: 2048 }` или `reasoning_effort`). Для простых задач его снижают (экономия времени и денег), для архитектурных — повышают.
2. **Context Engineering & Agent Skills (`SKILL.md`):** Вместо гигантских промптов-простыней инструкции разбиваются на переиспользуемые модульные навыки (Skills), загружаемые агентом по требованию, плюс компактное сжатие истории диалога и **Structured Outputs** (гарантированный JSON по Pydantic/Zod-схеме).
3. **Вызов инструментов (Function / Tool Calling):** Модель сама понимает, когда ей не хватает данных, и генерирует аргументы для вашей функции (получение курса валют, чтение файла, поиск в базе данных).

---

## 🛠️ Собери: Практическое задание
Запустите первый проект репозитория — **[Проект №1: Умная фабрика контента](../../projects/01-content-factory/)**:
```bash
cd projects/01-content-factory
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python content_factory.py "ИИ-агенты в 2027 году" --demo --tone technical
```

Изучите, как один промпт трансформируется в 5 различных форматов (саммари, пост для Telegram, тред, рассылка, видео-сценарий) с точным контролем тона и телеметрии затрат.

<details>
<summary>💡 Подсказка 1: активация venv на macOS/Linux</summary>

На macOS и Linux активируйте виртуальное окружение командой `source .venv/bin/activate` вместо `.venv\Scripts\activate`.
</details>

<details>
<summary>💡 Подсказка 2: проверка без ключа</summary>

В режиме `--demo` API-ключ не нужен — перезапустите скрипт с `--tone casual` и `--tone corporate` и сравните файлы в `output/`.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] В папке `output/` создано 5 markdown-файлов.
- [ ] Терминал вывел итоговую сводку: количество входных и выходных токенов и расчетную стоимость в USD.
- [ ] Вы попробовали флаги `--tone casual` и `--tone corporate` и увидели разницу в лексике сгенерированных текстов.

---

## 🚀 Что дальше
Поздравляем! Вы завершили трек «Новичок». Теперь переходите к **Треку Разработчика** и **[Проекту №2: Telegram-бот Второй мозг + FastMCP](../../projects/02-telegram-mcp/)**!

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Modern prompt engineering has evolved into **Context Engineering**: managing test-time compute budgets, modular Agent Skills (`SKILL.md`), Structured Outputs, and reliable tool calling.

## 🛠️ Build: Practical Exercise
Run Project #1:
```bash
cd projects/01-content-factory
python content_factory.py "AI Agents in 2027" --demo --tone technical
```

<details>
<summary>💡 Hint 1: Virtual environment activation</summary>

On macOS/Linux activate the virtual environment with `source .venv/bin/activate` instead of `.venv\Scripts\activate`.
</details>

<details>
<summary>💡 Hint 2: Zero-key verification</summary>

No API key is required in `--demo` mode — re-run with `--tone casual` and `--tone corporate` and compare files inside `output/`.
</details>

## 📋 Verify: Self-Checklist
- [ ] 5 output files generated in `output/`.
- [ ] Telemetry summary printed to terminal.
- [ ] Experimented with different `--tone` presets.

## 🚀 Next Step
You have graduated from the Beginner Track! Move to the Developer Track and **Project #2: Telegram Bot + FastMCP**.
