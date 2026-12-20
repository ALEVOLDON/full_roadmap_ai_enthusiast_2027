# Урок 02 (Монетизация): Evals, Observability и безопасность агентов

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Главное отличие коммерческого ИИ-продукта от пет-проекта — **измеримое качество и контролируемая безопасность**. Когда вы меняете промпт или переходите на новую модель, без авто-оценки (Evals) вы не знаете, стало лучше или сломалось 30% кейсов.

### 3 опоры production-агентов:
1. **Evals (оценка качества):**
   - **Golden Dataset:** 20–100 эталонных запросов с ожидаемыми критериями.
   - **Deterministic Checks:** проверка JSON-схемы, прохождения unit-тестов, отсутствия запрещённых паттернов.
   - **LLM-as-a-Judge:** сильная модель оценивает ответы быстрой по рубрике (1–5) на точность, полноту и галлюцинации.
2. **Observability (трассировка):** запись каждого шага агента (latency, токены, стоимость, tool calls) в структурированный trace (`execution_trace.json`, OpenTelemetry, Langfuse).
3. **Agentic Security:**
   - **Изоляция кода:** запуск агента в Docker / microVM / E2B-песочнице, а не на хосте.
   - **Human-in-the-Loop (Approval Gates):** подтверждение человеком перед деструктивными действиями (`git push`, удаление файлов, отправка писем/платежей).
   - **Защита от Indirect Prompt Injection:** данные из внешних документов и MCP-инструментов всегда считаются недоверенными (untrusted data, never instructions).

---

## 🛠️ Собери: Практическое задание
Запустите автономного агента из **[Проекта №5](../../projects/05-autonomous-agent-cli/)**, а затем прогоните автоматический eval-раннер по его `execution_trace.json`:

```bash
cd projects/05-autonomous-agent-cli
python agent.py --demo
python eval_runner.py
```

Eval-раннер проверит:
- наличие трассировки (`execution_trace.json`) и завершение цикла самокоррекции;
- соблюдение бюджета стоимости и лимита шагов;
- прохождение защитных проверок (Path Traversal / отсутствие небезопасных команд).

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Запустили `python agent.py --demo` и `python eval_runner.py` — получили отчёт с итоговым баллом.
- [ ] Понимаете разницу между детерминированными проверками и LLM-as-a-Judge.
- [ ] Знаете, какие tool calls требуют Human-in-the-Loop подтверждения в продакшене.

---

## 🚀 Что дальше
Переходите к **[Уроку 03: Production-деплой, Stripe-биллинг и авторизация](03_production_billing_deploy.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
In production AI engineering, **Evals**, **Observability**, and **Agentic Security** separate hobby demos from reliable products. Combine golden datasets, deterministic checks, LLM-as-a-Judge rubrics, OpenTelemetry/Langfuse traces, sandboxed execution (Docker/E2B), and Human-in-the-Loop approval gates.

## 🛠️ Build: Practical Exercise
Run Project #5 and evaluate its execution trace:
```bash
cd projects/05-autonomous-agent-cli
python agent.py --demo
python eval_runner.py
```

## 📋 Verify: Self-Checklist
- [ ] Ran `agent.py --demo` and `eval_runner.py` with a passing eval score.
- [ ] Understand deterministic assertions vs. LLM-as-a-Judge scoring.
- [ ] Identified destructive tool calls requiring Human-in-the-Loop approval.

## 🚀 Next Step
Proceed to **Lesson 03: Production Deployment, Stripe Billing & Auth**.
