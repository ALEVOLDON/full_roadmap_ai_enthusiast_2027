# Урок 04 (Разработчик): Мультиагентная оркестрация

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Один гигантский промпт плохо справляется со сложными задачами: модель одновременно пытается планировать, писать код и критиковать сама себя.
**Мультиагентная оркестрация** разделяет ответственности на специализированные роли с жёстким циклом обратной связи:
1. **Planner (Планировщик):** разбивает цель на этапы и критерии успеха.
2. **Executor (Исполнитель):** генерирует черновик или решение по плану.
3. **Reviewer (Ревьюер):** проверяет результат по рубрике (полнота, отказоустойчивость, безопасность, наблюдаемость) и возвращает список доработок на следующую итерацию.

---

## 🛠️ Собери: Практическое задание
Запустите **[Проект №4: Автономный мультиагентный оркестратор](../../projects/04-multi-agent-orchestrator/)** и проследите цикл Planner → Executor → Reviewer:

```bash
cd projects/04-multi-agent-orchestrator
python orchestrator.py "Build a B2B SaaS legal document generator with Stripe"
```

Обратите внимание, как ревьюер выставляет оценку по 4 критериям и отправляет конкретные замечания исполнителю до достижения проходного порога (`score >= 0.85`).

<details>
<summary>💡 Подсказка 1: работа без API-ключа</summary>

Если `OPENAI_API_KEY` не задан, `orchestrator.py` автоматически переключается на встроенный офлайн-движок — можно безопасно изучать цикл и логи без затрат.
</details>

<details>
<summary>💡 Подсказка 2: ограничение числа итераций</summary>

Всегда задавайте `max_iterations` и порог выхода (`score >= 0.85`), иначе цикл Executor ↔ Reviewer может уйти в бесконечные доработки и сжечь бюджет.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Запустили `orchestrator.py` со своей целью и увидели все 3 роли (Planner, Executor, Reviewer).
- [ ] Разобрались, как замечания Reviewer передаются обратно в Executor.
- [ ] Понимаете, зачем ограничивать цикл по `max_iterations` и порогу `score`.

---

## 🚀 Что дальше
Переходите к **[Уроку 05: Realtime и мультимодальные агенты (Voice / Vision)](05_realtime_multimodal_agents.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Monolithic prompts struggle when a single model must plan, implement, and critique simultaneously. **Multi-agent orchestration** splits responsibilities across focused roles (**Planner → Executor → Reviewer**) with a bounded feedback loop.

## 🛠️ Build: Practical Exercise
Run **Project #4 (`projects/04-multi-agent-orchestrator`)** and inspect the iterative review loop:
```bash
cd projects/04-multi-agent-orchestrator
python orchestrator.py "Build a B2B SaaS legal document generator with Stripe"
```

<details>
<summary>💡 Hint 1: Zero-key offline mode</summary>

Without `OPENAI_API_KEY`, `orchestrator.py` automatically falls back to its built-in offline engine so you can trace the full loop for free.
</details>

<details>
<summary>💡 Hint 2: Bound your feedback loops</summary>

Always set `max_iterations` alongside your pass threshold (`score >= 0.85`) to prevent infinite Executor ↔ Reviewer loops from draining tokens.
</details>

## 📋 Verify: Self-Checklist
- [ ] Ran `orchestrator.py` and observed Planner, Executor, and Reviewer stages.
- [ ] Traced how Reviewer feedback feeds the next Executor iteration.
- [ ] Understand why loops must be bounded by `max_iterations`.

## 🚀 Next Step
Proceed to **[Lesson 05: Realtime Multimodal Agents (Voice & Vision)](05_realtime_multimodal_agents.md)**.
