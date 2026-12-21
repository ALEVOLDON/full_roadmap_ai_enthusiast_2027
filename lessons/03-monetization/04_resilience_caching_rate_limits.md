# Урок 04 (Монетизация): Отказоустойчивость, Fallback-роутинг и лимиты

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Даже топовые LLM-провайдеры периодически возвращают `HTTP 429` (rate limit), `503` (перегрузка) или таймауты. В коммерческом продукте один сбой API не должен «ронять» всех пользователей.

### 3 уровня отказоустойчивости в продакшене:
1. **Fallback Chain (цепочка моделей):** если основная модель (`gpt-6-luna`) недоступна после ретраев, запрос автоматически уходит на резервный провайдер (`gemini-3.6-flash` или `claude-sonnet-5-5`).
2. **Таймауты и бюджет ретраев:** ограничивайте время ожидания (например, `timeout=15s`) и число попыток (`max_retries=2`), чтобы не блокировать воркеры.
3. **Защита от перегрузок (Per-user Rate Limit):** квоты по пользователю (token bucket / sliding window) не дают одному боту или ошибке на клиенте исчерпать ваш API-баланс.

---

## 🛠️ Собери: Практическое задание
Реализуйте простой роутер с резервной моделью (fallback) и проверьте его поведение при имитации сбоя основного провайдера:

```python
MODELS_PRIORITY = ["gpt-6-luna", "gemini-3.6-flash", "claude-sonnet-5-5"]

def call_with_fallback(call_fn, prompt: str) -> tuple[str, str]:
    last_error = None
    for model in MODELS_PRIORITY:
        try:
            return model, call_fn(model, prompt)
        except TimeoutError as exc:
            last_error = exc
    raise RuntimeError(f"All providers failed: {last_error}")
```

<details>
<summary>💡 Подсказка 1: не ретрайте все ошибки подряд</summary>

Повторяйте запрос или переключайтесь на fallback при транзиентных сбоях (`429`, `500`, `503`, таймаут). Ошибки авторизации (`401`) и невалидного запроса (`400`) ретраем не лечатся.
</details>

<details>
<summary>💡 Подсказка 2: логируйте, какая модель реально ответила</summary>

Всегда сохраняйте имя фактически сработавшей модели (`served_by`) в логах и телеметрии — иначе вы не заметите скрытую деградацию или рост себестоимости из-за частого fallback.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Понимаете разницу между транзиентными (`429`, `503`) и постоянными (`400`, `401`) ошибками.
- [ ] Добавили fallback-цепочку моделей и логирование `served_by`.
- [ ] Продумали per-user лимит запросов для защиты бюджета.

---

## 🚀 Что дальше
Переходите к **[Уроку 05: Запуск AI SaaS, метрики и цикл улучшений](05_launch_metrics_retention.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Every LLM provider hits transient `429` rate limits, `503` outages, or timeouts. Production AI SaaS products stay online by combining **fallback model chains**, strict **timeouts and retry budgets**, and **per-user rate limits**.

## 🛠️ Build: Practical Exercise
Implement the `call_with_fallback` helper above and simulate a `TimeoutError` on the primary model to verify seamless failover to the secondary provider.

<details>
<summary>💡 Hint 1: Only retry transient errors</summary>

Trigger retries or fallbacks on transient errors (`429`, `500`, `503`, timeouts). Permanent errors like `400` or `401` will fail on every attempt.
</details>

<details>
<summary>💡 Hint 2: Record which model served the request</summary>

Always log the actual `served_by` model in telemetry so frequent fallbacks to a pricier model never go unnoticed.
</details>

## 📋 Verify: Self-Checklist
- [ ] Distinguished transient (`429`/`503`) vs. permanent (`400`/`401`) errors.
- [ ] Tested fallback switching and `served_by` logging.
- [ ] Defined a per-user rate limit to protect API spend.

## 🚀 Next Step
Proceed to **[Lesson 05: Launching AI SaaS, Metrics & Feedback Loops](05_launch_metrics_retention.md)**.
