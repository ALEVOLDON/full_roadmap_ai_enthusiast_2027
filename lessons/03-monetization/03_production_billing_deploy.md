# Урок 03 (Монетизация): Production-деплой, Stripe-биллинг и авторизация

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Чтобы превратить ИИ-скрипт в бизнес, вам нужна надёжная обвязка вокруг LLM:
- **Аутентификация и квоты:** каждый пользователь привязан к тарифу и лимиту токенов/запросов (rate limiting), чтобы один клиент не сжёг весь ваш API-баланс.
- **Stripe Webhooks с проверкой подписи:** никогда не доверяйте редиректу с фронтенда (`?paid=true`). Активируйте подписку только по подписанному вебхуку `checkout.session.completed` с проверкой `Stripe-Signature`.
- **Современный фронтенд-стек:** Next.js 16 + Tailwind v4 + **Vercel AI SDK 7** (стриминг ответов, нативная работа с MCP-инструментами и мультимодальностью).

---

## 🛠️ Собери: Практическое задание
Изучите реализацию авторизации, учёта токенов и проверки подписи Stripe в **[Проекте №3](../../projects/03-micro-saas/app/main.py)**:

```python
# Проверка подписи Stripe Webhook (концептуальный паттерн)
import stripe

event = stripe.Webhook.construct_event(
    payload=raw_body,
    sig_header=stripe_signature,
    secret=STRIPE_WEBHOOK_SECRET,
)
if event["type"] == "checkout.session.completed":
    upgrade_user_plan(event["data"]["object"]["customer_email"])
```

Проверьте эндпоинты Проекта №3:
1. Регистрация/вход и получение токена.
2. Генерация договора с учётом квоты и семантического кэша.
3. Проверка метрик экономии в `/api/user/status`.

<details>
<summary>💡 Подсказка 1: сырое тело для проверки подписи</summary>

Передавайте в `stripe.Webhook.construct_event` сырое тело запроса (`await request.body()`) — повторная сериализация JSON сломает подпись `Stripe-Signature`.
</details>

<details>
<summary>💡 Подсказка 2: проверка счётчиков квот</summary>

Вызовите `/api/user/status` до и после генерации, чтобы увидеть обновление счётчиков токенов и экономии кэша.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Понимаете, почему активация тарифа должна идти через верифицированный Stripe Webhook.
- [ ] Проверили учёт квот/токенов и кэш-статистику в Проекте №3.
- [ ] Готовы перейти к бонусному **[Проекту №6: Realtime / Multimodal Voice & Vision Агент](../../projects/06-realtime-multimodal-agent/)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Turning an AI prototype into a profitable B2B service requires per-user auth, token metering, rate limiting, and cryptographically verified **Stripe Webhooks** paired with a modern Next.js 16 + Vercel AI SDK 7 frontend.

## 🛠️ Build: Practical Exercise
Inspect auth, token metering, and Stripe webhook verification in `projects/03-micro-saas/app/main.py`, then test contract generation and `/api/user/status`.

<details>
<summary>💡 Hint 1: Verify against the raw body</summary>

Pass the raw unparsed request body (`await request.body()`) into `stripe.Webhook.construct_event` — re-serializing JSON breaks the HMAC signature.
</details>

<details>
<summary>💡 Hint 2: Check metering deltas</summary>

Test `/api/user/status` before and after a generation request to watch token usage and cache savings update.
</details>

## 📋 Verify: Self-Checklist
- [ ] Understand why plan upgrades must rely on verified Stripe webhook signatures.
- [ ] Tested token metering and cache stats in Project #3.
- [ ] Ready for **Bonus Project #6: Realtime Multimodal Agent**.
