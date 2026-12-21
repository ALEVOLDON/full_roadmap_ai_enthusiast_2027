# Урок 01 (Монетизация): Экономика LLM, маршрутизация и семантический кэш

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Запустить ИИ-прототип легко — сложно не уйти в минус, когда придут первые 1 000 пользователей. В продакшене 2027 года маржинальность Micro-SaaS держится на трёх механизмах:
1. **Semantic Routing (умная маршрутизация):** 80% простых запросов идут на быстрые модели (`gpt-6-luna`, `gemini-3.6-flash` — ~$0.10–0.75/1M токенов), и только 20% сложных — на frontier reasoning (`GPT-6.3`, `Claude Sonnet 5.5`, `Gemini 4`).
2. **Prompt Caching (кэширование системного префикса):** снижает стоимость повторного системного промпта и длинного контекста до **90%** (например, `$0.01/1M` на cached input).
3. **Semantic Vector Cache:** если новый запрос по косинусному сходству (`cosine >= 0.90`) совпадает с уже обработанным, ответ возвращается за **<5 мс** и **$0.00**.

---

## 🛠️ Собери: Практическое задание
Запустите бэкенд **[Проекта №3: Микро-SaaS для бизнеса](../../projects/03-micro-saas/)** и проверьте попадание в семантический кэш:

```bash
cd projects/03-micro-saas
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Отправьте два похожих запроса (например, генерация NDA для стартапа и перефразированный NDA-запрос) через Swagger UI (`http://127.0.0.1:8000/docs`) или `curl`:

```python
# Паттерн семантической маршрутизации
def pick_model(task_complexity: str) -> str:
    if task_complexity == "high":
        return "claude-sonnet-5-5"   # Deep synthesis & legal review
    return "gpt-6-luna"              # Fast transformation & drafts
```

<details>
<summary>💡 Подсказка 1: удобный способ отправить запросы</summary>

Откройте `http://127.0.0.1:8000/docs`, чтобы удобно отправлять тестовые запросы через Swagger UI без ручного `curl`.
</details>

<details>
<summary>💡 Подсказка 2: как поймать cache hit</summary>

Во втором запросе сохраните близкий смысл (например, NDA для стартапа), чтобы косинусное сходство превысило порог и вернулось `cached: true`.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Понимаете разницу между Prompt Caching (на стороне провайдера) и Semantic Vector Cache (на стороне вашего бэкенда).
- [ ] Запустили Проект №3 и увидели `cached: true` при повторном похожем запросе.
- [ ] Посчитали юнит-экономику: стоимость 1 генерации vs цена подписки ($19–$49/мес).

---

## 🚀 Что дальше
Переходите к **[Уроку 02: Evals, Observability и безопасность агентов](02_evals_observability_guardrails.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Shipping an AI demo is easy; keeping healthy SaaS margins at scale requires **Semantic Routing** (fast models like `gpt-6-luna` / `gemini-3.6-flash` for 80% of traffic), **Provider Prompt Caching** (up to 90% input discount), and a **Semantic Vector Cache** (<5ms, $0.00 repeat hits).

## 🛠️ Build: Practical Exercise
Run **Project #3 (`projects/03-micro-saas`)** with `uvicorn app.main:app --reload`, send two semantically similar contract requests via `/docs`, and observe the cache hit (`cached: true`).

<details>
<summary>💡 Hint 1: Use Swagger UI for quick testing</summary>

Open `http://127.0.0.1:8000/docs` in your browser to send test requests interactively without hand-writing `curl`.
</details>

<details>
<summary>💡 Hint 2: Triggering a cache hit</summary>

On the second request, keep the meaning very close (e.g. NDA for a startup) so cosine similarity passes the cache threshold and returns `cached: true`.
</details>

## 📋 Verify: Self-Checklist
- [ ] Understand Provider Prompt Caching vs. Backend Semantic Vector Cache.
- [ ] Verified a semantic cache hit in Project #3.
- [ ] Calculated per-request unit economics against SaaS subscription pricing.

## 🚀 Next Step
Proceed to **Lesson 02: Evals, Observability & Agentic Security**.
