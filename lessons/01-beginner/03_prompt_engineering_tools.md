# Урок 03: Промпт-инжиниринг и инструменты (Test-Time Compute, Tools)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2026 году
Промпт-инжиниринг 2026 года — это не подбор «магических заклинаний». Это управление двумя механизмами:
1. **Бюджет рассуждений (Reasoning Budget):** Модели вроде OpenAI o3 / Claude 3.7 Sonnet могут рассуждать до того, как дать ответ. Вы настраиваете, сколько токенов модель может потратить на размышления (`thinking: { type: "enabled", budget_tokens: 2048 }`). Для простых задач это выключают (экономия времени и денег), для архитектурных задач — включают на максимум.
2. **Вызов инструментов (Function / Tool Calling):** Модель сама понимает, когда ей не хватает данных, и генерирует аргументы для вашей функции (например, получение курса валют, чтение файла, поиск в базе данных).

---

## 🛠️ Собери: Практическое задание
Запустите первый проект репозитория — **[Проект №1: Умная фабрика контента](../../projects/01-content-factory/)**:
```bash
cd projects/01-content-factory
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python content_factory.py "ИИ-агенты в 2026 году" --demo --tone technical
```

Изучите, как один промпт трансформируется в 5 различных форматов (саммари, пост для Telegram, тред, рассылка, видео-сценарий) с точным контролем тона и телеметрии затрат.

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
## 🎯 Why This Matters in 2026
Modern prompt engineering is about tool calling and test-time compute budget allocation.

## 🛠️ Build: Practical Exercise
Run Project #1:
```bash
cd projects/01-content-factory
python content_factory.py "AI Agents in 2026" --demo --tone technical
```

## 📋 Verify: Self-Checklist
- [ ] 5 output files generated in `output/`.
- [ ] Telemetry summary printed to terminal.
- [ ] Experimented with different `--tone` presets.

## 🚀 Next Step
You have graduated from the Beginner Track! Move to the Developer Track and **Project #2: Telegram Bot + FastMCP**.
