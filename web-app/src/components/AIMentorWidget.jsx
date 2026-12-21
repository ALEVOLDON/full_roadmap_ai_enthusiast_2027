import { useState, useEffect, useRef } from 'react';
import { Settings, BrainCircuit, Zap, Trash2, Bot, Send, X } from 'lucide-react';
import { useLanguage } from '../context/language';

const PROVIDERS = {
  gemini: {
    label: 'Google Gemini (Free tier)',
    defaultModel: 'gemini-3.6-flash',
    fallbackModels: ['gemini-3.5-flash-lite'],
    keyPlaceholder: 'AIzaSy...',
    keyUrl: 'aistudio.google.com',
  },
  groq: {
    label: 'Groq Cloud (Free tier)',
    defaultModel: 'llama-4-scout-17b-16e-instruct',
    keyPlaceholder: 'gsk_...',
    keyUrl: 'console.groq.com',
  },
  openrouter: {
    label: 'OpenRouter (Free models)',
    defaultModel: 'meta-llama/llama-4-scout:free',
    keyPlaceholder: 'sk-or-...',
    keyUrl: 'openrouter.ai/keys',
  },
  openai: {
    label: 'OpenAI (gpt-6-luna)',
    defaultModel: 'gpt-6-luna',
    keyPlaceholder: 'sk-...',
    keyUrl: 'platform.openai.com/api-keys',
  },
};

const ROADMAP_SYSTEM_PROMPT = `You are the official AI Navigator for "VectorPath — AI Engineering Roadmap 2027" (https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/).
Guide users concisely regarding:
- 3 tracks & 15 hands-on lessons (5 per track):
  1. Beginner (b1–b5): LLM basics, system prompting & guardrails, Context Engineering & Project #1, Structured Outputs (Pydantic), AGENTS.md & SKILL.md.
  2. Developer (d1–d5): Frontier API & SSE streaming, RAG & vector search, FastMCP server & safe tools, Multi-Agent Orchestration (Project #4), Realtime Voice/Vision & HITL (Project #6).
  3. Monetization (m1–m5): LLM unit economics & semantic cache, Evals/Observability/Security (Project #5), Stripe webhooks & deploy (Project #3), Resilience/Fallback/Rate limits, Launch metrics & Feedback-to-Eval loop.
- 6 starter projects in projects/ (all support offline --demo or fallback mode with zero API keys): 01-content-factory, 02-telegram-mcp, 03-micro-saas, 04-multi-agent-orchestrator, 05-autonomous-agent-cli + eval_runner.py, 06-realtime-multimodal-agent.
- Site features: progressive hints inside every lesson + quiz hints, guided Start/Continue flow with Prev/Next navigation, localStorage progress save/export, free downloadable PNG certificate (auto-opens after completing 15/15 lessons, includes unique ID and course URL), and optional Support modal (GitHub Star + configurable tip links).
- Tech stack: Context Engineering, MCP 2026-07, RAG, Evals, gpt-6-luna, claude-sonnet-5-5, gemini-3.6-flash, DeepSeek-V4.1-Flash, pgvector, PydanticAI, LangGraph, Next.js 16, Vercel AI SDK 7.
Reply clearly in the user's language.`;

const getWelcomeMessage = (lang) => ({
  sender: 'mentor',
  text: lang === 'ru'
    ? 'Привет! Я ИИ-Навигатор по VectorPath (15 уроков, 6 проектов). Спросите про треки, подсказки, бесплатный сертификат, офлайн-запуск или подключение бесплатных моделей.'
    : 'Hi! I am the AI Navigator for VectorPath (15 lessons, 6 projects). Ask about tracks, hints, the free certificate, offline --demo runs, or free LLM API keys.',
});

export const AIMentorWidget = () => {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const messagesEndRef = useRef(null);

  const [provider, setProvider] = useState(() => {
    const saved = localStorage.getItem('ai_mentor_provider') || 'gemini';
    return PROVIDERS[saved] ? saved : 'gemini';
  });
  const [customModel, setCustomModel] = useState(() => localStorage.getItem('ai_mentor_custom_model') || '');
  const [apiKey, setApiKey] = useState(() => {
    localStorage.removeItem('ai_mentor_apikey');
    return sessionStorage.getItem('ai_mentor_apikey') || '';
  });
  const [thinkingBudget, setThinkingBudget] = useState(() => localStorage.getItem('ai_mentor_thinking') || 'deep');
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    localStorage.setItem('ai_mentor_provider', provider);
  }, [provider]);

  useEffect(() => {
    localStorage.setItem('ai_mentor_custom_model', customModel);
  }, [customModel]);

  useEffect(() => {
    sessionStorage.setItem('ai_mentor_apikey', apiKey);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem('ai_mentor_thinking', thinkingBudget);
  }, [thinkingBudget]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isLoading, isOpen]);

  const displayedMessages = chatHistory.length > 0 ? chatHistory : [getWelcomeMessage(lang)];

  const activeProvider = PROVIDERS[provider] || PROVIDERS.gemini;
  const activeModel = customModel.trim() || activeProvider.defaultModel;

  const presetQuestions = lang === 'ru'
    ? [
        'Как получить сертификат?',
        'Какие бесплатные модели можно подключить?',
        'Какие 6 проектов входят в курс?',
      ]
    : [
        'How do I get the certificate?',
        'Which free models can I use?',
        'Which 6 projects are included?',
      ];

  const getSiteSpecificFallbackAnswer = (query) => {
    const q = query.toLowerCase();

    if (q.includes('сертификат') || q.includes('certificate') || q.includes('диплом')) {
      return lang === 'ru'
        ? 'После прохождения всех 15 уроков (в любом порядке) окно бесплатного сертификата VectorPath откроется автоматически. Введите имя и фамилию — можно скачать PNG (1600×1000) с уникальным ID и ссылкой на курс и сразу поделиться в Telegram, LinkedIn или X.'
        : 'Once you complete all 15 lessons (in any order), the free VectorPath certificate opens automatically. Enter your full name to download a 1600×1000 PNG with a unique ID and course link, and share it on Telegram, LinkedIn, or X.';
    }

    if (q.includes('подсказ') || q.includes('hint')) {
      return lang === 'ru'
        ? 'В каждом из 15 уроков есть пошаговые подсказки к практике («Показать подсказку 0/2») и наводящие подсказки при ошибке в квизе. В Markdown-версиях на GitHub они оформлены как свёрнутые <details>-спойлеры.'
        : 'Every lesson includes progressive practice hints ("Show Hint 0/2") and targeted hints when you pick a wrong quiz option. The GitHub Markdown lessons mirror them as collapsible <details> blocks.';
    }

    if (q.includes('донат') || q.includes('поддерж') || q.includes('support') || q.includes('donate') || q.includes('star') || q.includes('звезд')) {
      return lang === 'ru'
        ? 'Курс и все 6 проектов бесплатны. Нажмите «Поддержать» в футере сайта (или в окне сертификата), чтобы поставить ⭐ на GitHub или воспользоваться подключёнными ссылками поддержки.'
        : 'The roadmap and all 6 projects are free. Click "Support" in the footer (or inside the certificate modal) to star the repo on GitHub or use any configured tip link.';
    }

    if (q.includes('ключ') || q.includes('key') || q.includes('бесплатн') || q.includes('free') || q.includes('groq') || q.includes('gemini') || q.includes('openrouter') || q.includes('модел')) {
      return lang === 'ru'
        ? 'Для бесплатных живых ответов откройте ⚙️ Настройки:\n• Google Gemini (gemini-3.6-flash) — бесплатный ключ на aistudio.google.com\n• Groq (llama-4-scout-17b-16e-instruct) — быстрый free tier на console.groq.com\n• OpenRouter (*:free модели) — ключ на openrouter.ai/keys\nТакже можно указать любой свой ID модели в поле Custom Model.'
        : 'For free live responses, open ⚙️ Settings:\n• Google Gemini (gemini-3.6-flash) — free tier key at aistudio.google.com\n• Groq (llama-4-scout-17b-16e-instruct) — fast free tier at console.groq.com\n• OpenRouter (*:free models) — key at openrouter.ai/keys\nYou can also enter any Custom Model ID.';
    }

    if (q.includes('прогресс') || q.includes('сохран') || q.includes('progress') || q.includes('начать') || q.includes('start')) {
      return lang === 'ru'
        ? 'Нажмите «Начать курс» в верхней части страницы — откроется первый не пройденный урок, а внутри работают кнопки «Назад» / «Следующий урок». Прогресс сохраняется в localStorage браузера и экспортируется через кнопку «Прогресс» в шапке.'
        : 'Click "Start Course" near the top to open your next unfinished lesson, then move sequentially with Prev/Next buttons. Progress saves in localStorage and can be exported from the Share button in the header.';
    }

    if (q.includes('проект') || q.includes('project')) {
      if (q.includes('1') || q.includes('фабрик') || q.includes('content')) {
        return lang === 'ru'
          ? 'Проект №1 (projects/01-content-factory): превращает идею в 5 форматов контента. Запуск без ключа: `python content_factory.py "AI Agents 2027" --demo --tone technical`.'
          : 'Project #1 (projects/01-content-factory): turns one idea into 5 content formats. Zero-key run: `python content_factory.py "AI Agents 2027" --demo --tone technical`.';
      }
      if (q.includes('2') || q.includes('telegram') || q.includes('mcp')) {
        return lang === 'ru'
          ? 'Проект №2 (projects/02-telegram-mcp): RAG-бот с базой знаний и безопасным FastMCP-сервером (защита от path traversal). Демо: `python bot.py --demo`.'
          : 'Project #2 (projects/02-telegram-mcp): RAG Telegram bot with a safe FastMCP server (path traversal protection). Demo: `python bot.py --demo`.';
      }
      if (q.includes('3') || q.includes('saas') || q.includes('stripe')) {
        return lang === 'ru'
          ? 'Проект №3 (projects/03-micro-saas): B2B генератор договоров с SQLite-авторизацией, семантическим векторным кэшем и вебхуками Stripe.'
          : 'Project #3 (projects/03-micro-saas): B2B contract generator with SQLite auth, semantic vector cache, and verified Stripe webhooks.';
      }
      if (q.includes('4') || q.includes('оркестр') || q.includes('multi')) {
        return lang === 'ru'
          ? 'Проект №4 (projects/04-multi-agent-orchestrator): цикл из 3 агентов Planner → Executor → Reviewer с оценкой качества и встроенным офлайн-режимом.'
          : 'Project #4 (projects/04-multi-agent-orchestrator): Planner → Executor → Reviewer loop with scoring and built-in offline fallback.';
      }
      if (q.includes('5') || q.includes('cli') || q.includes('eval')) {
        return lang === 'ru'
          ? 'Проект №5 (projects/05-autonomous-agent-cli): автономный coding-агент с 6 инструментами, песочницей, трассировкой и авто-оценкой `eval_runner.py`.'
          : 'Project #5 (projects/05-autonomous-agent-cli): autonomous CLI coding agent with 6 tools, sandbox, execution trace, and `eval_runner.py`.';
      }
      if (q.includes('6') || q.includes('voice') || q.includes('vision') || q.includes('голос') || q.includes('hitl')) {
        return lang === 'ru'
          ? 'Бонус-проект №6 (projects/06-realtime-multimodal-agent): мультимодальный Voice & Vision агент с Human-in-the-Loop (HITL) подтверждением опасных действий.'
          : 'Bonus Project #6 (projects/06-realtime-multimodal-agent): multimodal Voice & Vision agent with HITL approval gates for sensitive actions.';
      }
      return lang === 'ru'
        ? 'В курсе 6 стартовых проектов (все запускаются без API-ключей в --demo/офлайн-режиме):\n1. Smart Content Factory\n2. Telegram RAG + FastMCP\n3. B2B Micro-SaaS + Semantic Cache\n4. Multi-Agent Orchestrator\n5. Autonomous Coding Agent + Evals\n6. Bonus: Realtime Voice & Vision + HITL.'
        : 'There are 6 starter projects (all runnable offline with zero API keys):\n1. Smart Content Factory\n2. Telegram RAG + FastMCP\n3. B2B Micro-SaaS + Semantic Cache\n4. Multi-Agent Orchestrator\n5. Autonomous Coding Agent + Evals\n6. Bonus: Realtime Voice & Vision + HITL.';
    }

    if (q.includes('трек') || q.includes('path') || q.includes('уровн') || q.includes('новичок') || q.includes('разработчик') || q.includes('монетизаци')) {
      return lang === 'ru'
        ? 'В VectorPath 3 трека по 5 уроков (всего 15):\n• Новичок (b1–b5): база LLM, системные промпты, Проект №1, Pydantic Structured Outputs, AGENTS.md/SKILL.md.\n• Разработчик (d1–d5): SSE-стриминг, RAG, FastMCP, мультиагенты (Проект №4), Realtime & HITL (Проект №6).\n• Монетизация (m1–m5): экономика и кэш, Evals (Проект №5), Stripe (Проект №3), fallback/лимиты, метрики запуска.'
        : 'VectorPath has 3 tracks with 5 lessons each (15 total):\n• Beginner (b1–b5): LLM basics, system prompting, Project #1, Pydantic Structured Outputs, AGENTS.md/SKILL.md.\n• Developer (d1–d5): SSE streaming, RAG, FastMCP, multi-agents (Project #4), Realtime & HITL (Project #6).\n• Monetization (m1–m5): economics & caching, Evals (Project #5), Stripe (Project #3), fallbacks/limits, launch metrics.';
    }

    return lang === 'ru'
      ? 'Я ИИ-Навигатор VectorPath. Подскажу по 15 урокам, подсказкам, 6 проектам, бесплатному PNG-сертификату и настройке бесплатных API-ключей (Gemini / Groq / OpenRouter) в ⚙️ Настройках.'
      : 'I am the VectorPath AI Navigator. Ask me about the 15 lessons, hints, 6 starter projects, the free PNG certificate, or setting up free API keys (Gemini / Groq / OpenRouter) in ⚙️ Settings.';
  };

  const callLiveLLM = async (query, history) => {
    const key = apiKey.trim();
    if (!key) return { text: null, error: null };

    const thinkingInstruction = thinkingBudget === 'deep'
      ? '\n\n[Mode: Deep technical reasoning. Be precise, concrete, and structured.]'
      : '\n\n[Mode: Fast & concise. Give crisp bullet points.]';
    const systemText = `${ROADMAP_SYSTEM_PROMPT}${thinkingInstruction}`;
    const maxTokens = thinkingBudget === 'deep' ? 750 : 380;
    const temperature = thinkingBudget === 'deep' ? 0.3 : 0.6;
    const recentTurns = history.slice(-6).filter((m) => !m.isError);

    try {
      if (provider === 'gemini') {
        const candidates = customModel.trim()
          ? [customModel.trim()]
          : [activeProvider.defaultModel, ...(activeProvider.fallbackModels || [])];
        const contents = [
          ...recentTurns.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            parts: [{ text: m.text }],
          })),
          { role: 'user', parts: [{ text: query }] },
        ];

        let lastStatus = null;
        for (const modelName of candidates) {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(key)}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                system_instruction: { parts: [{ text: systemText }] },
                contents,
                generationConfig: { maxOutputTokens: maxTokens, temperature },
              }),
            }
          );
          if (response.ok) {
            const data = await response.json();
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) return { text, model: modelName, error: null };
          } else {
            lastStatus = response.status;
          }
        }
        return { text: null, error: `HTTP ${lastStatus || 'error'}` };
      }

      const endpoint =
        provider === 'groq'
          ? 'https://api.groq.com/openai/v1/chat/completions'
          : provider === 'openrouter'
            ? 'https://openrouter.ai/api/v1/chat/completions'
            : 'https://api.openai.com/v1/chat/completions';

      const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      };
      if (provider === 'openrouter') {
        headers['HTTP-Referer'] = 'https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/';
        headers['X-Title'] = 'VectorPath AI Navigator';
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: activeModel,
          messages: [
            { role: 'system', content: systemText },
            ...recentTurns.map((m) => ({
              role: m.sender === 'user' ? 'user' : 'assistant',
              content: m.text,
            })),
            { role: 'user', content: query },
          ],
          temperature,
          max_tokens: maxTokens,
        }),
      });

      if (!response.ok) {
        return { text: null, error: `HTTP ${response.status}` };
      }
      const data = await response.json();
      const text = data?.choices?.[0]?.message?.content;
      if (text) return { text, model: activeModel, error: null };
      return { text: null, error: 'Empty response' };
    } catch {
      return { text: null, error: lang === 'ru' ? 'Ошибка сети / CORS' : 'Network / CORS error' };
    }
  };

  const handleSend = async (textToSend) => {
    const query = (textToSend ?? inputQuery).trim();
    if (!query || isLoading) return;

    const priorHistory = chatHistory;
    setChatHistory((prev) => [...prev, { sender: 'user', text: query }]);
    if (!textToSend) setInputQuery('');
    setIsLoading(true);

    if (apiKey.trim()) {
      const result = await callLiveLLM(query, priorHistory);
      if (result.text) {
        setChatHistory((prev) => [...prev, { sender: 'mentor', text: result.text, model: result.model }]);
      } else {
        const errorNotice = lang === 'ru'
          ? `⚠️ Не удалось получить ответ от ${provider.toUpperCase()} (${result.error}). Проверьте API-ключ или ID модели в Настройках.\n\nОтвет из встроенной базы:\n`
          : `⚠️ Could not reach ${provider.toUpperCase()} (${result.error}). Check your API key or Model ID in Settings.\n\nBuilt-in answer:\n`;
        setChatHistory((prev) => [
          ...prev,
          { sender: 'mentor', text: errorNotice + getSiteSpecificFallbackAnswer(query), isError: true },
        ]);
      }
    } else {
      setChatHistory((prev) => [...prev, { sender: 'mentor', text: getSiteSpecificFallbackAnswer(query) }]);
    }

    setIsLoading(false);
  };

  const handleClear = () => {
    setChatHistory([]);
  };

  return (
    <div className={`fixed bottom-6 right-6 font-space-grotesk ${isOpen ? 'z-50' : 'z-30'}`}>
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-2.5 bg-slate-900/90 hover:bg-slate-800/95 text-slate-100 font-semibold rounded-full border border-secondary/40 shadow-[0_8px_30px_rgba(2,6,23,0.65),0_0_20px_rgba(76,215,246,0.18)] hover:border-secondary/70 hover:-translate-y-0.5 backdrop-blur-xl transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
          <Bot className="w-4 h-4 text-secondary" />
          <span className="hidden sm:inline text-xs tracking-wide">{lang === 'ru' ? 'ИИ-Навигатор' : 'AI Navigator'}</span>
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl w-80 sm:w-96 shadow-2xl overflow-hidden flex flex-col max-h-[560px]">
          {/* Header */}
          <div className="bg-slate-950 p-3.5 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Bot className="w-4 h-4 text-secondary shrink-0" />
              <span className="font-bold text-white text-sm truncate">
                {lang === 'ru' ? 'ИИ-Навигатор' : 'AI Navigator'}
              </span>
              {apiKey.trim() ? (
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase tracking-wider shrink-0">
                  {provider}
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[9px] font-bold uppercase tracking-wider shrink-0">
                  Built-in
                </span>
              )}
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[9px] font-bold uppercase tracking-wider shrink-0">
                {thinkingBudget === 'deep'
                  ? <><BrainCircuit className="w-2.5 h-2.5" /> Deep</>
                  : <><Zap className="w-2.5 h-2.5" /> Fast</>}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title={lang === 'ru' ? 'Очистить чат' : 'Clear chat'}
                aria-label="Clear chat"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={`p-1.5 rounded transition-colors cursor-pointer ${
                  isSettingsOpen ? 'text-amber-400 bg-slate-800' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
                title={lang === 'ru' ? 'Настройки модели' : 'Model Settings'}
                aria-label="Model Settings"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close navigator"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Settings Drawer */}
          {isSettingsOpen && (
            <div className="p-4 bg-slate-950 border-b border-slate-800 text-xs space-y-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  {lang === 'ru' ? 'Провайдер:' : 'Provider:'}
                </label>
                <select
                  value={provider}
                  onChange={(e) => {
                    setProvider(e.target.value);
                    setCustomModel('');
                  }}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-secondary"
                >
                  {Object.entries(PROVIDERS).map(([id, cfg]) => (
                    <option key={id} value={id}>{cfg.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  {lang === 'ru' ? 'Модель (необязательно менять):' : 'Model ID (optional override):'}
                </label>
                <input
                  type="text"
                  value={customModel}
                  onChange={(e) => setCustomModel(e.target.value)}
                  placeholder={activeProvider.defaultModel}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 font-mono text-[11px] focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  {lang === 'ru' ? 'Режим ответа:' : 'Thinking Budget:'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setThinkingBudget('fast')}
                    className={`py-1.5 px-2 rounded-lg border text-center transition-all cursor-pointer ${
                      thinkingBudget === 'fast'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center justify-center gap-1">
                      <Zap className="w-3 h-3" />
                      {lang === 'ru' ? 'Быстрый' : 'Fast'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setThinkingBudget('deep')}
                    className={`py-1.5 px-2 rounded-lg border text-center transition-all cursor-pointer ${
                      thinkingBudget === 'deep'
                        ? 'bg-purple-500/20 border-purple-500 text-purple-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center justify-center gap-1">
                      <BrainCircuit className="w-3 h-3" />
                      {lang === 'ru' ? 'Глубокий' : 'Deep'}
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  API Key ({lang === 'ru' ? 'хранится только в этой вкладке' : 'stored in sessionStorage only'}):
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder={activeProvider.keyPlaceholder}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-secondary"
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  {lang === 'ru' ? 'Ключ:' : 'Get key:'} {activeProvider.keyUrl}
                </p>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3 text-xs">
            {displayedMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl max-w-[90%] whitespace-pre-line leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-primary/20 text-slate-100 ml-auto border border-primary/30'
                    : msg.isError
                      ? 'bg-amber-500/10 text-amber-100 border border-amber-500/30'
                      : 'bg-slate-800 text-slate-200 border border-slate-700'
                }`}
              >
                {msg.text}
                {msg.model && (
                  <div className="mt-1.5 text-[9px] font-mono text-slate-400">{msg.model}</div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="p-3 bg-slate-800/60 rounded-xl text-slate-400 text-xs italic animate-pulse">
                {lang === 'ru' ? `Запрос к ${activeModel}...` : `Querying ${activeModel}...`}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Presets */}
          <div className="px-4 py-2 bg-slate-950/50 border-t border-slate-800/80 flex flex-wrap gap-1.5">
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(q)}
                className="text-[10px] bg-slate-800 hover:bg-slate-700 text-cyan-300 px-2 py-1 rounded-lg border border-slate-700 transition-colors text-left cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={lang === 'ru' ? 'Спросить о VectorPath...' : 'Ask about VectorPath...'}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={isLoading}
              className="px-3 py-1.5 bg-primary text-white font-bold rounded-xl text-xs hover:bg-primary/80 transition-colors disabled:opacity-50 cursor-pointer flex items-center justify-center"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIMentorWidget;
