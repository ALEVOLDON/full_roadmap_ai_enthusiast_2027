# Урок 05 (Монетизация): Запуск AI SaaS, метрики и цикл улучшений

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Релиз — это не финал, а старт измеримого цикла улучшений. Чтобы AI-продукт рос и оставался прибыльным, нужно отслеживать **4 продуктовые и экономические метрики**:
1. **Cost per Active User (CPAU):** средняя стоимость LLM-вызовов на одного активного пользователя в месяц (должна оставлять запас ≥ 60–75% валовой маржи).
2. **Cache Hit Rate:** доля запросов, обслуженных из семантического или prompt-кэша.
3. **TTFT p95 и Error Rate:** скорость первого ответа для 95% запросов и доля ошибок/fallback.
4. **Feedback-to-Eval Loop:** каждая жалоба пользователя (👎) превращается в новый тест-кейс в golden dataset, чтобы однажды исправленная ошибка больше не возвращалась.

---

## 🛠️ Собери: Практическое задание
Посчитайте базовую юнит-экономику вашего AI SaaS на простом примере:

```python
monthly_price_usd = 29.0
requests_per_user = 200
cost_per_request_usd = 0.015
cache_hit_rate = 0.35

effective_cost = requests_per_user * (1 - cache_hit_rate) * cost_per_request_usd
gross_margin_pct = ((monthly_price_usd - effective_cost) / monthly_price_usd) * 100
print(f"LLM COGS: ${effective_cost:.2f}/user | Gross margin: {gross_margin_pct:.1f}%")
```

Попробуйте изменить `cache_hit_rate` с `0.35` до `0.0` и `cost_per_request_usd` до `0.08` — посмотрите, как быстро «тает» маржа без кэша и маршрутизации.

<details>
<summary>💡 Подсказка 1: учитывайте тяжёлых пользователей</summary>

Средняя маржа часто скрывает 5% power-юзеров, которые делают в 10 раз больше запросов. Всегда проверяйте p95 по расходу токенов на пользователя, а не только среднее.
</details>

<details>
<summary>💡 Подсказка 2: превращайте провалы в golden tests</summary>

Храните обезличенные примеры неудачных ответов (с согласия пользователя) и добавляйте их в `eval_runner.py` при каждом обновлении промпта или модели.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Посчитали `LLM COGS` и валовую маржу для своего сценария.
- [ ] Проверили чувствительность маржи к `cache_hit_rate` и выбору модели.
- [ ] Спроектировали простой цикл: `жалоба пользователя → кейс в golden dataset → прогон evals`.

---

## 🚀 Что дальше
Поздравляем! Вы прошли все **15 уроков** и готовы собрать собственный коммерческий AI-продукт на базе 6 стартовых проектов репозитория.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Shipping is just the beginning. Profitable AI SaaS teams monitor four core metrics — **Cost per Active User**, **Cache Hit Rate**, **TTFT p95 / Error Rate**, and a **Feedback-to-Eval Loop** that turns every user thumbs-down into a permanent golden test case.

## 🛠️ Build: Practical Exercise
Run the unit-economics snippet above and compare gross margin at `cache_hit_rate = 0.35` vs. `0.0` and higher per-request costs.

<details>
<summary>💡 Hint 1: Watch the power-user tail</summary>

Averages hide heavy users who send 10x more requests. Always check p95 token spend per user in addition to the mean.
</details>

<details>
<summary>💡 Hint 2: Feed failures into evals</summary>

Capture anonymized bad responses (with user consent) and add them to your golden dataset so regressions stay fixed across prompt and model upgrades.
</details>

## 📋 Verify: Self-Checklist
- [ ] Calculated `LLM COGS` and gross margin for your SaaS idea.
- [ ] Tested margin sensitivity to `cache_hit_rate` and model cost.
- [ ] Designed a `user feedback → golden test → eval run` loop.

## 🚀 Next Step
Congratulations — you completed all **15 lessons** of AI Roadmap 2027!
