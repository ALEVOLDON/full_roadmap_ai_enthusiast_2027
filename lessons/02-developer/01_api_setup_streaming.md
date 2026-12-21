# Урок 01 (Разработчик): Работа с Frontier API, Streaming и Ретраи

🇷🇺 [Русская версия](#русская-версия) | 🇺🇸 [English Version](#english-version)

---

<a name="русская-версия"></a>
## 🎯 Зачем это нужно знать в 2027 году
В production-системах вызовы LLM без потоковой передачи (Streaming) создают ощущение «зависшего» интерфейса (Time-To-First-Token может составлять 3–8 секунд на моделях рассуждения).
Streaming через Server-Sent Events (SSE) возвращает первые токены за <400 мс, а экспоненциальный бэкофф (Exponential Backoff) предотвращает падение сервиса при минутных лимитах (HTTP 429 / 503).

---

## 💡 Ключевой концепт
1. **Server-Sent Events (SSE):** Соединение остаётся открытым, и токены приходят кусочками (`delta.content`).
2. **Exponential Backoff:** При ошибке `RateLimitError` или сетевом сбое нельзя мгновенно спамить повторными запросами — задержка удваивается с каждым разом (`wait = base * 2 ** attempt + jitter`).

---

## 🛠️ Собери: Практическое задание
Напишите скрипт, который выполняет потоковый запрос к модели с автоматическим выводом токенов в терминал в реальном времени и подсчётом общего количества сгенерированных токенов:

```python
import os
import sys
import time
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", "dummy_key"))

def stream_reasoning(prompt: str):
    print("⏳ Подключение к модели...", end="", flush=True)
    start = time.time()
    first_token_time = None
    token_count = 0

    try:
        response = client.chat.completions.create(
            model="gpt-6-luna",
            messages=[{"role": "user", "content": prompt}],
            stream=True
        )
        print("\r🚀 Ответ: ", end="", flush=True)
        for chunk in response:
            content = chunk.choices[0].delta.content or ""
            if content:
                if first_token_time is None:
                    first_token_time = time.time() - start
                sys.stdout.write(content)
                sys.stdout.flush()
                token_count += 1
        
        print(f"\n\n📊 TTFT: {first_token_time:.2f}s | Всего токенов: ~{token_count}")
    except Exception as e:
        print(f"\n⚠️ Ошибка вызова API: {e}")

if __name__ == "__main__":
    stream_reasoning("Объясни в трёх предложениях разницу между REST и MCP.")
```

<details>
<summary>💡 Подсказка 1: буферизация вывода</summary>

Обязательно передавайте `flush=True` в `print()` (или используйте `sys.stdout.flush()`), иначе буферизация Python скроет эффект стриминга.
</details>

<details>
<summary>💡 Подсказка 2: точный замер TTFT</summary>

Фиксируйте `start = time.time()` прямо перед вызовом API, а `first_token_time` — на первом непустом чанке `delta.content`.
</details>

---

## 📋 Проверь: Чеклист самопроверки
- [ ] Текст появляется в терминале посимвольно/пословно без паузы в несколько секунд.
- [ ] Вы замерили TTFT (Time To First Token) — он должен быть значительно меньше полного времени генерации.
- [ ] Добавлена обработка ошибок сети (`try/except`).

---

## 🚀 Что дальше
Переходите к **[Уроку 02: Архитектура RAG и векторизация](02_rag_vector_indexing.md)**.

---

<a name="english-version"></a>
## 🎯 Why This Matters in 2027
Production AI apps rely on SSE streaming to minimize perceived latency (TTFT < 500ms) and exponential backoff to survive rate limits.

## 🛠️ Build: Practical Exercise
Run the streaming script above to observe real-time token streaming and calculate TTFT.

<details>
<summary>💡 Hint 1: Avoid stdout buffering</summary>

Always pass `flush=True` to `print()` (or call `sys.stdout.flush()`) — otherwise Python buffers stdout and hides the real-time streaming effect.
</details>

<details>
<summary>💡 Hint 2: Measuring TTFT accurately</summary>

Record `start = time.time()` right before the API call and capture `first_token_time` on the first non-empty `delta.content` chunk.
</details>

## 📋 Verify: Self-Checklist
- [ ] Output streams live to stdout without blocking.
- [ ] TTFT is logged and understood.

## 🚀 Next Step
Proceed to **[Lesson 02: RAG Architecture & Vector Indexing](02_rag_vector_indexing.md)**.
