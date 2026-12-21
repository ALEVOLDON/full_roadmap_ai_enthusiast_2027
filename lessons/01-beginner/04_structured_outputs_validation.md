# Урок 04: Structured Outputs и валидация схем (Pydantic)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
«Попросить модель ответить в JSON» — недостаточно для продакшена. Достаточно одного лишнего комментария или переименованного ключа, чтобы парсер упал.
**Structured Outputs** гарантируют соответствие ответа строгой схеме данных (JSON Schema / Pydantic / Zod) ещё на уровне декодирования, а валидация в коде защищает ваш бэкенд от неожиданных значений.

### 3 уровня надёжности вывода:
1. **JSON Mode (`response_format={"type": "json_object"}`):** гарантирует синтаксически валидный JSON, но не фиксирует имена и типы полей.
2. **Strict Schema / Pydantic (`model_validate_json`):** фиксирует обязательные поля, типы (`int`, `float`, `Literal[...]`) и вложенные структуры.
3. **Graceful Validation Fallback:** при ошибке `ValidationError` отправляйте модели текст ошибки для одной автоматической попытки исправления (retry-with-feedback).

---

## 🛠️ Собери: Практическое задание
Опишите Pydantic-модель для классификации тикетов поддержки и проверьте, как она отклоняет невалидный вывод:

```python
from typing import Literal
from pydantic import BaseModel, Field

class SupportTicket(BaseModel):
    category: Literal["billing", "bug", "feature"]
    priority: Literal["low", "medium", "high"]
    summary: str = Field(max_length=120)

sample = '{"category": "bug", "priority": "high", "summary": "Webhook returns 500 on empty body"}'
ticket = SupportTicket.model_validate_json(sample)
print(ticket.model_dump())
```

<details>
<summary>💡 Подсказка 1: разница между json.loads и Pydantic</summary>

`json.loads()` проверяет только синтаксис JSON. `SupportTicket.model_validate_json()` дополнительно проверяет типы полей, допустимые значения `Literal` и ограничения вроде `max_length`.
</details>

<details>
<summary>💡 Подсказка 2: протестируйте негативный кейс</summary>

Попробуйте заменить `"priority": "high"` на `"priority": "urgent"` — Pydantic выбросит `ValidationError`, и именно это спасает ваш код от тихих багов.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Валидный JSON успешно проходит `SupportTicket.model_validate_json()`.
- [ ] Недопустимое значение в `Literal` вызывает `ValidationError`.
- [ ] Вы понимаете, зачем ограничивать retry-with-feedback 1–2 попытками (защита от бесконечного цикла и лишнего расхода токенов).

---

## 🚀 Что дальше
Переходите к **[Уроку 05: Работа с AI-агентами (`AGENTS.md` и `SKILL.md`)](05_agent_workflows_skills.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Simply asking an LLM to "reply in JSON" is fragile in production. **Structured Outputs** enforce JSON Schema / Pydantic contracts directly during decoding, while code-side validation shields downstream logic from bad types or missing fields.

## 🛠️ Build: Practical Exercise
Define a Pydantic `SupportTicket` model using `Literal` fields and validate both a valid JSON string and an invalid priority value with `model_validate_json()`.

<details>
<summary>💡 Hint 1: json.loads vs. Pydantic</summary>

`json.loads()` only checks JSON syntax. `SupportTicket.model_validate_json()` also enforces field types, `Literal` enums, and constraints like `max_length`.
</details>

<details>
<summary>💡 Hint 2: Test the failure path</summary>

Change `"priority": "high"` to `"priority": "urgent"` — Pydantic raises `ValidationError`, catching schema drift before it breaks your backend.
</details>

## 📋 Verify: Self-Checklist
- [ ] Valid JSON parses cleanly via `model_validate_json()`.
- [ ] Invalid `Literal` value triggers `ValidationError`.
- [ ] Understand why retry-with-feedback should be capped at 1–2 attempts.

## 🚀 Next Step
Proceed to **[Lesson 05: Working with AI Coding Agents (`AGENTS.md` & `SKILL.md`)](05_agent_workflows_skills.md)**.
