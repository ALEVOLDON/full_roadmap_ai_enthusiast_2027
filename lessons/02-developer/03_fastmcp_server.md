# Урок 03 (Разработчик): Разработка FastMCP-сервера

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
Model Context Protocol (**MCP 2026-07**) — общепринятый открытый стандарт взаимодействия между ИИ-клиентами (Claude Desktop, Cursor, Antigravity, терминальные агенты) и внешними данными.
Вместо написания кастомных плагинов под каждого провайдера, вы пишете **один FastMCP-сервер**, и он мгновенно подключается к любому совместимому клиенту.

### Архитектура FastMCP и транспорты:
- **Tools (`@mcp.tool()`):** Исполняемые функции (вызов API, запуск поиска, чтение базы данных).
- **Resources (`@mcp.resource("uri://...")`):** Чтение данных в контекст модели по URI (файлы, системные метрики).
- **Транспорты (`stdio` vs Streamable HTTP):** Локальные инструменты работают через `stdio`, а облачные / серверные (Next.js, FastAPI) используют **Streamable HTTP** с проверкой Bearer/OAuth-токенов (стандарт MCP 2026-07).
- **Безопасность (Agentic Security):** Обязательная валидация путей (Path Traversal Protection), защита от **Indirect Prompt Injection** (текст из внешних документов считается данными, а не инструкциями) и Human-in-the-Loop подтверждение для деструктивных операций.

---

## 🛠️ Собери: Практическое задание
Создайте минимальный FastMCP-сервер на Python:

```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("SystemHealthMCP")

@mcp.tool()
def get_system_status() -> dict:
    """Return health status and uptime metrics."""
    return {"status": "HEALTHY", "protocol_version": "2.0", "region": "local"}

@mcp.resource("config://app")
def get_config() -> str:
    """Return application configuration."""
    return "APP_ENV=production\nLOG_LEVEL=INFO"

if __name__ == "__main__":
    # Локальный режим: transport="stdio"
    # Удалённый production-режим (MCP 2026-07): transport="streamable-http"
    mcp.run(transport="stdio")
```

И проверьте его вызов через **[Проект №2: Telegram FastMCP](../../projects/02-telegram-mcp/)**:
```bash
python projects/02-telegram-mcp/mcp_server.py --cli
```
Протестируйте команды:
- `tools` (список доступных инструментов сервера)
- `read: rag_architecture_2026.md` (чтение документа)
- `read: ../../README.md` (проверка срабатывания защиты `Access Denied`)

<details>
<summary>💡 Подсказка 1: начните с команды tools</summary>

Сначала введите в CLI команду `tools`, чтобы увидеть список всех зарегистрированных инструментов и их аргументов.
</details>

<details>
<summary>💡 Подсказка 2: проверка защиты пути</summary>

При вызове `read: ../../README.md` ожидается `Access Denied` — это подтверждает, что путь заперт внутри `knowledge_base/`.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Сервер корректно стартует и регистрирует декораторы `@mcp.tool()` и `@mcp.resource()`.
- [ ] Инструмент `read_document` блокирует выход за пределы доверенной директории.
- [ ] Вы протестировали запуск бота: `python bot.py --demo`.

---

## 🚀 Что дальше
Поздравляем! Вы освоили фундамент разработчика. Переходите к **[Проекту №3: Микро-SaaS для бизнеса](../../projects/03-micro-saas/)** и треку Монетизации!

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Model Context Protocol (MCP 2026-07) is the universal protocol connecting frontier LLMs to local (`stdio`) and remote (`streamable-http` + OAuth/Bearer) tools and data sources with strict path-traversal and indirect prompt-injection defenses.

## 🛠️ Build: Practical Exercise
Test FastMCP tools and directory traversal protections:
```bash
python projects/02-telegram-mcp/mcp_server.py --cli
```

<details>
<summary>💡 Hint 1: Start with the tools command</summary>

In the CLI prompt, type `tools` first to see every registered tool name and its expected arguments.
</details>

<details>
<summary>💡 Hint 2: Verify path traversal defense</summary>

When testing `read: ../../README.md`, look for `Access Denied` — that confirms `Path.resolve()` stays locked inside `knowledge_base/`.
</details>

## 📋 Verify: Self-Checklist
- [ ] `@mcp.tool()` and `@mcp.resource()` registered correctly.
- [ ] Traversal attacks (`../../`) blocked with `Access Denied`.
- [ ] Ran `python bot.py --demo`.

## 🚀 Next Step
Proceed to **Project #3: Micro-SaaS for Business** and the Money Track.
