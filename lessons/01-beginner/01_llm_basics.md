# Урок 01: База LLM (Архитектура, Токены, Контекст 2026)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
В 2027 году модели уже не просто предсказывают следующее слово — они умеют динамически распределять вычислительные ресурсы (Test-Time Compute) во время генерации ответа. Однако базовые физические ограничения языковых моделей остались неизменными:
1. **Токенизация:** LLM видит не буквы или слова, а числовые ID токенов (в среднем 1 токен ≈ 3-4 символа на английском, или 1-2 символа на кириллице).
2. **Контекстное окно и затухание внимания (Attention Drift):** Модели с окном 1M–2M токенов (Gemini 3.6 Flash / Gemini 4) легко вмещают целые книги, но ключевые инструкции в середине длинного контекста часто теряют вес («lost in the middle»).
3. **Параметры сэмплирования:** `temperature` (креативность vs детерминизм) и `top_p`. Для кода и структурированного вывода температура всегда должна быть `<= 0.2`.

---

## 🛠️ Собери: Практическое задание
Создайте простой скрипт на Python или выполните запрос через cURL, который:
1. Отправляет запрос к модели (например, `gpt-6-luna` или `gemini-3.6-flash`).
2. Принудительно выставляет `temperature=0.0` (полный детерминизм).
3. Запрашивает ответ в строгом JSON-формате со списком из 3 ключевых рисков невнимания к токенизации.

### Пример реализации:
```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

response = client.chat.completions.create(
    model="gpt-6-luna",
    temperature=0.0,
    messages=[
        {"role": "user", "content": "Перечисли 3 главных риска игнорирования токенизации при разработке ИИ-систем в формате JSON: {\"risks\": [\"...\"]}"}
    ],
    response_format={"type": "json_object"}
)

print(response.choices[0].message.content)
```

<details>
<summary>💡 Подсказка 1: обязательное условие для JSON-режима</summary>

При использовании `response_format={"type": "json_object"}` слово «JSON» обязательно должно присутствовать в самом тексте промпта, иначе API вернёт ошибку валидации.
</details>

<details>
<summary>💡 Подсказка 2: как проверить детерминизм</summary>

Если ответы слегка отличаются при повторе, убедитесь, что передано `temperature=0.0`, и проверяйте результат через `json.loads()` вместо визуального сравнения.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Ответ возвращается в валидном JSON без лишнего Markdown-текста вокруг.
- [ ] При трёх повторных запусках со значением `temperature=0.0` вывод остаётся идентичным (детерминизм проверен).
- [ ] Вы понимаете разницу в стоимости: входные токены (Prompt Tokens) стоят в 2-4 раза дешевле выходных (Completion Tokens).

---

## 🚀 Что дальше
Переходите к **[Уроку 02: Системные промпты](02_system_prompting.md)**, чтобы научиться задавать модели жесткие ролевые рамки и защищаться от Prompt Injection.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
In 2027, frontier models dynamically scale reasoning at inference time. Yet, the foundational mechanics of LLMs remain essential:
1. **Tokenization:** LLMs operate on token IDs, not raw characters (1 token ≈ 4 English characters).
2. **Context Windows & Attention Drift:** Even with 1M+ context limits, instructions buried in the middle can be neglected.
3. **Sampling Parameters:** Keep `temperature <= 0.2` for deterministic code and data workflows.

## 🛠️ Build: Practical Exercise
Write a Python script that invokes an LLM with `temperature=0.0` and demands structured JSON containing 3 risks of token blindness.

<details>
<summary>💡 Hint 1: JSON mode requirement</summary>

Include the word "JSON" explicitly in the user prompt when using `response_format={"type": "json_object"}` — OpenAI rejects the call otherwise.
</details>

<details>
<summary>💡 Hint 2: Verifying determinism</summary>

If the output still differs slightly across runs, verify you passed `temperature=0.0` and validate with `json.loads()` rather than visual inspection.
</details>

## 📋 Verify: Self-Checklist
- [ ] Output parses as valid JSON.
- [ ] Output is deterministic across repeated runs with `temperature=0.0`.
- [ ] Understand input vs output token cost differences.

## 🚀 Next Step
Proceed to **[Lesson 02: System Prompting](02_system_prompting.md)**.
