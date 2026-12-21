# Урок 05 (Разработчик): Realtime и мультимодальные агенты (Voice / Vision)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Современные агенты работают не только с текстом — они видят скриншоты/кадры камеры, слушают голос и вызывают инструменты в реальном времени.
В мультимодальных системах критичны 3 инженерных решения:
1. **Единая сессия с низкой задержкой:** потоковая передача аудио/текста и быстрая модель (`gemini-3.6-flash` или Live API) для живого отклика.
2. **Разделение прав инструментов:** безопасные read-only вызовы (`inspect_dashboard`, `check_metrics`) выполняются автоматически.
3. **Human-in-the-Loop (HITL) барьер:** перед критичными действиями (`deploy_release`, `send_invoice`) агент обязан запросить явное подтверждение человека.

---

## 🛠️ Собери: Практическое задание
Запустите бонусный **[Проект №6: Realtime Multimodal Voice & Vision Agent](../../projects/06-realtime-multimodal-agent/)** в офлайн-демо режиме:

```bash
cd projects/06-realtime-multimodal-agent
python agent_live.py --demo
```

Проследите весь сценарий: обработка голосовых реплик и кадра экрана, безопасные вызовы инструментов, блокировка критичного действия через HITL-подтверждение и итоговая телеметрия задержки и стоимости.

<details>
<summary>💡 Подсказка 1: режим без GEMINI_API_KEY</summary>

Флаг `--demo` работает без зависимостей и API-ключей. Для live-режима добавьте `GEMINI_API_KEY` в `.env` и запустите `agent_live.py --prompt "..."`.
</details>

<details>
<summary>💡 Подсказка 2: принцип минимальных привилегий</summary>

Всегда разделяйте tool definitions на read-only (автоматические) и mutating (требуют HITL-подтверждения или dry-run превью).
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Запустили `python agent_live.py --demo` и прошли сценарий до конца.
- [ ] Отличили безопасные read-only инструменты от опасных mutating-действий.
- [ ] Понимаете, как в мультимодальной сессии контролируются задержка и стоимость.

---

## 🚀 Что дальше
Поздравляем — вы завершили расширенный трек Разработчика! Переходите к **[Треку Монетизации](../03-monetization/01_llm_economics_semantic_cache.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Modern AI agents process voice, screenshots, and text in unified low-latency sessions while invoking external tools. Production safety requires separating automatic read-only tools from high-impact mutating actions gated by **Human-in-the-Loop (HITL)** confirmation.

## 🛠️ Build: Practical Exercise
Run **Project #6 (`projects/06-realtime-multimodal-agent`)** in offline demo mode:
```bash
cd projects/06-realtime-multimodal-agent
python agent_live.py --demo
```

<details>
<summary>💡 Hint 1: Zero-key demo vs. Live mode</summary>

`--demo` requires no API keys or extra setup. To test live Gemini reasoning (`gemini-3.6-flash`), set `GEMINI_API_KEY` in `.env` and pass `--prompt "..."`.
</details>

<details>
<summary>💡 Hint 2: Least privilege for tools</summary>

Always split tool definitions into read-only (auto-run) and state-changing (HITL approval or dry-run preview).
</details>

## 📋 Verify: Self-Checklist
- [ ] Completed `python agent_live.py --demo`.
- [ ] Distinguished read-only tools from HITL-gated actions.
- [ ] Understand how latency and cost are tracked in multimodal sessions.

## 🚀 Next Step
Congratulations on completing the Developer Track! Move on to the **Money Track**.
