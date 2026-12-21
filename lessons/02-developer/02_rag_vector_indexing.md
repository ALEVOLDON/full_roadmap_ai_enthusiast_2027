# Урок 02 (Разработчик): Архитектура RAG и Векторизация

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
RAG (Retrieval-Augmented Generation) решает проблему галлюцинаций LLM и позволяет работать с закрытыми приватными данными.
В 2027 году RAG перестал быть «просто закинуть текст в базу»:
1. **Чанкирование с перекрытием (Chunking + Overlap):** Текст делится на фрагменты (обычно 400–600 токенов) с нахлёстом (50–100 токенов), чтобы смысл предложений на стыке не терялся.
2. **Векторный поиск (Vector Similarity):** Текст переводится в математические векторы. Косинусное сходство (Cosine Similarity) находит наиболее близкие по смыслу пассажи независимо от точных совпадений слов.
3. **Grounded Citations (Строгое цитирование):** Модели запрещается придумывать факты — ответ строится строго с ссылкой на имя файла и номер чанка.

---

## 🛠️ Собери: Практическое задание
Изучите и запустите локальный векторный индекс из **[Проекта №2: Telegram MCP](../../projects/02-telegram-mcp/)**:
```bash
cd projects/02-telegram-mcp
python mcp_server.py --cli
```
Введите поисковый запрос:
```
search: prompt injection guardrails
```
Изучите, как индекс возвращает топ-3 наиболее релевантных фрагмента с указанием `score` (от 0.0 до 1.0) и пути к документу.

<details>
<summary>💡 Подсказка 1: рабочая директория</summary>

Запускайте команду из папки `projects/02-telegram-mcp`, чтобы индекс корректно нашёл директорию `knowledge_base/`.
</details>

<details>
<summary>💡 Подсказка 2: сравните точный и перефразированный запросы</summary>

Сравните `score` для точного термина (`search: prompt injection`) и перефразированного запроса, чтобы увидеть отличие TF-IDF от dense-эмбеддингов.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Сервер вывел результат поиска с коэффициентом релевантности (`score`) и цитатой фрагмента.
- [ ] Вы понимаете, почему TF-IDF подходит для мгновенного локального запуска без GPU, а для сложных семантических синонимов в проде подключают dense-модели (например, `text-embedding-3-small` или Qdrant).
- [ ] В выдаче виден относительный путь к файлу в `knowledge_base/`.

---

## 🚀 Что дальше
Переходите к **[Уроку 03: Разработка FastMCP-сервера](03_fastmcp_server.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
RAG grounds LLM responses in verifiable factual context through chunking, vector embeddings, and strict attribution.

## 🛠️ Build: Practical Exercise
Run the Project #2 CLI to execute semantic vector search over Markdown documentation:
```bash
cd projects/02-telegram-mcp
python mcp_server.py --cli
```
Try queries like `search: prompt injection guardrails` or `search: Model Context Protocol`.

<details>
<summary>💡 Hint 1: Working directory</summary>

Run the command from inside `projects/02-telegram-mcp` so `knowledge_base/` resolves cleanly.
</details>

<details>
<summary>💡 Hint 2: Compare exact vs. paraphrased queries</summary>

Compare scores for an exact term (`search: prompt injection`) versus a paraphrase to see the difference between TF-IDF and dense embeddings.
</details>

## 📋 Verify: Self-Checklist
- [ ] CLI returns top matching chunks with relevance score and citation.
- [ ] Understand sparse (TF-IDF) vs dense (neural) vector trade-offs.

## 🚀 Next Step
Proceed to **[Lesson 03: FastMCP Server Development](03_fastmcp_server.md)**.
