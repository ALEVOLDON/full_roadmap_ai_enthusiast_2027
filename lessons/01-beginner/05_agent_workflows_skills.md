# Урок 05: Работа с AI-агентами (`AGENTS.md` и `SKILL.md`)

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Сегодня большая часть разработки ведётся в связке с IDE/CLI-агентами (Cursor, Claude Code, Antigravity). Разница между хаотичным «вайб-кодингом» и предсказуемой инженерной работой — в **управляемом контексте проекта**:
1. **`AGENTS.md` (память проекта):** короткий файл в корне репозитория с картой папок, командами сборки/тестов, актуальными моделями и запретами.
2. **`SKILL.md` (модульные навыки):** повторяемые процедуры (например, «добавить новый проект» или «провести ревью безопасности»), которые агент подгружает только когда они нужны — без засорения контекстного окна.
3. **Маленькие проверяемые шаги:** сначала план и критерий готовности, затем точечная правка, затем прогон тестов и `git diff`.

---

## 🛠️ Собери: Практическое задание
Откройте файл `AGENTS.md` в корне этого репозитория и проверьте, как устроен контракт для coding-агентов:
1. Найдите раздел **Repository Map** и **Verification Commands**.
2. Изучите один из скиллов в `.agents/skills/` (например, `add-roadmap-project/SKILL.md`).
3. Сформулируйте промпт для агента с 4 элементами: *Цель → Файлы в скоупе → Ограничения → Команда проверки*.

```text
Goal: Add a CLI flag --json to scripts/check.py
Scope: scripts/check.py and tests/test_check.py only
Constraints: Keep default text output unchanged; no new dependencies
Verify: pytest -v tests/test_check.py
```

<details>
<summary>💡 Подсказка 1: держите AGENTS.md компактным</summary>

Не копируйте в `AGENTS.md` всю документацию репозитория. Оставьте только то, что агент не должен угадывать: карту папок, актуальные версии/модели, команды тестов и правила безопасности.
</details>

<details>
<summary>💡 Подсказка 2: когда выносить инструкцию в SKILL.md</summary>

Если сценарий нужен не в каждой задаче (например, выпуск релиза или добавление нового проекта), вынесите его в `.agents/skills/<name>/SKILL.md` — так контекст остаётся лёгким.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Вы изучили структуру `AGENTS.md` и хотя бы один `SKILL.md` в этом репозитории.
- [ ] Понимаете разницу между постоянной памятью проекта (`AGENTS.md`) и вызываемым по требованию навыком (`SKILL.md`).
- [ ] Умеете ставить агенту задачу с явным скоупом и командой проверки.

---

## 🚀 Что дальше
Поздравляем — вы завершили расширенный трек «Новичок»! Переходите к **[Треку Разработчика](../02-developer/01_api_setup_streaming.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Shipping reliably with IDE and CLI coding agents depends on structured repository context: a concise **`AGENTS.md`** for project conventions and verification commands, modular **`SKILL.md`** playbooks loaded on demand, and explicit task prompts specifying goal, scope, constraints, and checks.

## 🛠️ Build: Practical Exercise
Inspect `AGENTS.md` and one `.agents/skills/*/SKILL.md` in this repo, then draft a scoped task prompt containing Goal, Scope, Constraints, and Verification command.

<details>
<summary>💡 Hint 1: Keep AGENTS.md lean</summary>

Avoid dumping full docs into `AGENTS.md`. Keep only facts an agent cannot safely guess: repo layout, model defaults, test commands, and security boundaries.
</details>

<details>
<summary>💡 Hint 2: When to create a SKILL.md</summary>

Move infrequent multi-step runbooks (like releases or scaffolding a new project) into `.agents/skills/<name>/SKILL.md` so everyday tasks keep a clean context window.
</details>

## 📋 Verify: Self-Checklist
- [ ] Reviewed `AGENTS.md` and a `SKILL.md` in this repo.
- [ ] Can explain persistent project memory vs. on-demand skills.
- [ ] Drafted a prompt with explicit scope and verification command.

## 🚀 Next Step
Congratulations on completing the Beginner Track! Move on to the **Developer Track**.
