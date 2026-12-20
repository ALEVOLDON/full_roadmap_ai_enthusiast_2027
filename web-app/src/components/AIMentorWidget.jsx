import { useState, useEffect } from 'react';
import { Settings, BrainCircuit, Zap } from 'lucide-react';
import { useLanguage } from '../context/language';

const ROADMAP_SYSTEM_PROMPT = `You are the official AI Navigator for the "AI Roadmap 2027 — From Zero to Builder" website (https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/).
Your role is to guide users strictly regarding this website, its 3 learning paths (Beginner, Developer, Money — 9 hands-on lessons total), 6 starter projects (01-content-factory, 02-telegram-mcp, 03-micro-saas, 04-multi-agent-orchestrator, 05-autonomous-agent-cli + eval_runner.py, 06-realtime-multimodal-agent with HITL), the 2027 core tech stack (Context Engineering, MCP 2026-07, RAG, Evals, Claude Sonnet 5.5, OpenAI GPT-6 / GPT-6 Luna, Gemini 4 / 3.6 Flash, DeepSeek-V4.1-Flash, Supabase pgvector, LangGraph, PydanticAI, Next.js 16, Vercel AI SDK 7), and site features (Search, Quiz, Cheat Sheet 2027, Achievements, Progress Exporter).
Be helpful, concise, professional, and write in the user's language.`;

export const AIMentorWidget = () => {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [inputQuery, setInputQuery] = useState('');

  // Provider & Thinking Settings
  const [provider, setProvider] = useState(() => localStorage.getItem('ai_mentor_provider') || 'groq');
  const [apiKey, setApiKey] = useState(() => {
    localStorage.removeItem('ai_mentor_apikey'); // Clean legacy persistent storage
    return sessionStorage.getItem('ai_mentor_apikey') || '';
  });
  const [thinkingBudget, setThinkingBudget] = useState(() => localStorage.getItem('ai_mentor_thinking') || 'deep');

  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'mentor',
      text: lang === 'ru'
        ? 'Привет! Я ваш ИИ-Навигатор по сайту Дорожная карта ИИ 2027. Задайте любой вопрос по трекам, проектам #1–#6, Evals, стеку или настройкам моделей.'
        : 'Hello! I am your AI Navigator for the 2027 AI Roadmap site. Ask me anything about our paths, projects #1–#6, Evals, tech stack, or live LLM settings.'
    }
  ]);

  useEffect(() => {
    localStorage.setItem('ai_mentor_provider', provider);
  }, [provider]);

  useEffect(() => {
    sessionStorage.setItem('ai_mentor_apikey', apiKey);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem('ai_mentor_thinking', thinkingBudget);
  }, [thinkingBudget]);

  const presetQuestions = lang === 'ru'
    ? [
        'Какие проекты входят в карту?',
        'Что изучать на треке Разработчика?',
        'Как настроить бесплатный API ключ (Groq/Gemini)?'
      ]
    : [
        'Which starter projects are included?',
        'What to study in Developer Path?',
        'How to set up free API key (Groq/Gemini)?'
      ];

  const getSiteSpecificFallbackAnswer = (query) => {
    const q = query.toLowerCase();

    if (q.includes('ключ') || q.includes('key') || q.includes('groq') || q.includes('gemini') || q.includes('настро')) {
      return lang === 'ru'
        ? 'Откройте Настройки в шапке Навигатора. Вставьте бесплатный API-ключ от Groq (console.groq.com) или Google Gemini (aistudio.google.com) для включения живых ответов моделей Llama / Gemini 3.6 Flash в реальном времени.'
        : 'Open Settings in the Navigator header. Paste a free API key from Groq (console.groq.com) or Google Gemini (aistudio.google.com) to enable live real-time LLM responses.';
    }

    if (q.includes('проект') || q.includes('project') || q.includes('проекты') || q.includes('projects')) {
      if (q.includes('1') || q.includes('фабрика') || q.includes('content')) {
        return lang === 'ru'
          ? 'Проект №1 "Умная фабрика контента" (projects/01-content-factory): генерация 5 готовых форматов контента (резюме, тред, пост, рассылка, видео-скрипт) на базе OpenAI/Claude API с пресетами тональности.'
          : 'Project #1 "Smart Content Factory" (projects/01-content-factory): generates 5 publish-ready content formats using multi-provider LLM CLI.';
      }
      if (q.includes('2') || q.includes('telegram') || q.includes('телеграм') || q.includes('мозг')) {
        return lang === 'ru'
          ? 'Проект №2 "Telegram-бот Второй мозг + MCP" (projects/02-telegram-mcp): RAG-бот, отвечающий строго по вашим PDF/MD файлам через кастомный MCP-сервер.'
          : 'Project #2 "Second Brain Telegram Bot + MCP" (projects/02-telegram-mcp): RAG Telegram bot reading local files via a custom MCP server.';
      }
      if (q.includes('3') || q.includes('saas') || q.includes('договор')) {
        return lang === 'ru'
          ? 'Проект №3 "Микро-SaaS для бизнеса" (projects/03-micro-saas): B2B генератор договоров на FastAPI + Next.js с семантическим кэшированием и вебхуками Stripe.'
          : 'Project #3 "Micro-SaaS for Business" (projects/03-micro-saas): B2B contract generator on FastAPI + Next.js with semantic request caching & Stripe webhooks.';
      }
      if (q.includes('4') || q.includes('агент') || q.includes('оркестратор') || q.includes('multi')) {
        return lang === 'ru'
          ? 'Проект №4 "Мультиагентный оркестратор" (projects/04-multi-agent-orchestrator): автономная система взаимодействия 3 агентов (Planner, Executor, Reviewer) с итеративной доработкой.'
          : 'Project #4 "Multi-Agent Orchestrator" (projects/04-multi-agent-orchestrator): autonomous loop between Planner, Executor, and Reviewer agents.';
      }
      if (q.includes('5') || q.includes('cli') || q.includes('терминал') || q.includes('кодинг') || q.includes('autonomous')) {
        return lang === 'ru'
          ? 'Проект №5 "Автономный CLI-агент кодинга" (projects/05-autonomous-agent-cli): терминальный агент с циклом ReAct, адаптивным бюджетом размышлений (Thinking Budget), вызовом инструментов и самокоррекцией при тестировании.'
          : 'Project #5 "Autonomous CLI Coding Agent" (projects/05-autonomous-agent-cli): terminal agent with ReAct loop, thinking budget control, tool execution, and self-correction.';
      }
      if (q.includes('6') || q.includes('голос') || q.includes('voice') || q.includes('vision') || q.includes('мультимод') || q.includes('realtime') || q.includes('hitl')) {
        return lang === 'ru'
          ? 'Бонус-проект №6 "Realtime мультимодальный Voice & Vision агент" (projects/06-realtime-multimodal-agent): голосовой и визуальный копайлот с Human-in-the-Loop (HITL) шлюзом для подтверждения опасных действий.'
          : 'Bonus Project #6 "Realtime Multimodal Voice & Vision Agent" (projects/06-realtime-multimodal-agent): multimodal copilot with Human-in-the-Loop (HITL) approval gates for high-impact tools.';
      }
      return lang === 'ru'
        ? 'В дорожную карту входят 6 практических стартовых шаблонов:\n1. Умная фабрика контента\n2. Telegram-бот "Второй мозг" + FastMCP\n3. B2B Микро-SaaS\n4. Мультиагентный оркестратор\n5. Автономный CLI-агент кодинга + eval_runner.py\n6. Бонус: Realtime мультимодальный Voice & Vision агент. Все исходники в папке projects/!'
        : 'The roadmap features 6 starter project templates:\n1. Smart Content Factory\n2. Second Brain Telegram Bot + FastMCP\n3. B2B Micro-SaaS\n4. Multi-Agent Orchestrator\n5. Autonomous CLI Coding Agent + eval_runner.py\n6. Bonus: Realtime Multimodal Voice & Vision Agent. Sources are in projects/!';
    }

    if (q.includes('трек') || q.includes('path') || q.includes('уровн') || q.includes('level') || q.includes('новичок') || q.includes('разработчик') || q.includes('монетизаци')) {
      if (q.includes('новичок') || q.includes('beginner') || q.includes('1')) {
        return lang === 'ru'
          ? 'Трек №1 "Новичок": основы LLM (токены, контекст, температура), системный промптинг рассуждающих моделей (Claude Sonnet 5.5, OpenAI GPT-6, Gemini 4) и оркестрация без сложного кода.'
          : 'Path #1 "Beginner": LLM fundamentals, system prompting for reasoning models, and orchestration without complex code.';
      }
      if (q.includes('разработчик') || q.includes('developer') || q.includes('2')) {
        return lang === 'ru'
          ? 'Трек №2 "Разработчик": создание RAG-конвейеров, работа с векторными БД (Supabase pgvector / Qdrant), разработка MCP-серверов и автономных агентов.'
          : 'Path #2 "Developer": RAG pipelines, vector DBs (Supabase pgvector), custom MCP servers, and agentic workflows.';
      }
      if (q.includes('монетизаци') || q.includes('money') || q.includes('3') || q.includes('бизнес')) {
        return lang === 'ru'
          ? 'Трек №3 "Монетизация": деплой B2B сервисов (Next.js 16 + Tailwind v4 + Vercel AI SDK 7), семантическая маршрутизация, кэширование и платежи Stripe.'
          : 'Path #3 "Money": B2B Micro-SaaS deployment (Next.js 16, Vercel AI SDK 7), semantic request caching, and Stripe payments.';
      }
      return lang === 'ru'
        ? 'Карта включает 3 трека обучения: 1. Новичок (Основы), 2. Разработчик (Агенты & MCP), 3. Монетизация (Production & Micro-SaaS). Вы можете пройти тест (кнопка «Тест» в шапке) для выбора оптимального пути.'
        : 'The roadmap has 3 learning paths: 1. Beginner, 2. Developer, 3. Money Path. Use the Quiz button in the header to find your recommended starting point.';
    }

    return lang === 'ru'
      ? `Я ИИ-Навигатор по этому сайту. Отвечаю строго по материалам Дорожной карты ИИ 2027: трекам (Beginner/Developer/Money), 6 стартовым проектам #1–#6, Evals, стеку (MCP 2026-07, RAG, Claude Sonnet 5.5, OpenAI GPT-6, Gemini 3.6 Flash) и функциям дашборда. Откройте Настройки, чтобы подключить бесплатный ключ Groq или Gemini.`
      : `I am the AI Navigator for this 2027 AI Roadmap website. I strictly answer questions about our paths (Beginner/Developer/Money), 6 starter projects #1–#6, Evals, tech stack (MCP 2026-07, RAG, Claude Sonnet 5.5, OpenAI GPT-6, Gemini 3.6 Flash), and dashboard tools. Open Settings to configure a free Groq or Gemini key.`;
  };

  const callLiveLLM = async (query) => {
    if (!apiKey.trim()) return null;

    const thinkingInstruction = thinkingBudget === 'deep'
      ? '\n\n[Reasoning Mode: Deep System 2 Thinking. Analyze with high technical precision, consider trade-offs, and reference specific 2027 architectural patterns (Context Engineering, MCP 2026-07, RAG, Evals, tool calling).]'
      : '\n\n[Reasoning Mode: Fast System 1. Be direct, concise, and provide punchy bullet points.]';

    const fullPrompt = `${ROADMAP_SYSTEM_PROMPT}${thinkingInstruction}\n\nUser Question: ${query}`;
    const maxTokens = thinkingBudget === 'deep' ? 700 : 350;
    const temp = thinkingBudget === 'deep' ? 0.3 : 0.6;

    try {
      if (provider === 'groq') {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey.trim()}`
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [
              { role: 'system', content: ROADMAP_SYSTEM_PROMPT + thinkingInstruction },
              { role: 'user', content: query }
            ],
            temperature: temp,
            max_tokens: maxTokens
          })
        });
        const data = await response.json();
        return data?.choices?.[0]?.message?.content || null;
      } else if (provider === 'gemini') {
        const geminiModels = ['gemini-3.6-flash', 'gemini-3.5-flash-lite'];
        for (const modelName of geminiModels) {
          try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey.trim()}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [
                  { parts: [{ text: fullPrompt }] }
                ],
                generationConfig: {
                  maxOutputTokens: maxTokens,
                  temperature: temp
                }
              })
            });
            if (response.ok) {
              const data = await response.json();
              const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text) return text;
            }
          } catch {
            // Try next model fallback
            continue;
          }
        }
        return null;
      }
    } catch {
      return null;
    }
    return null;
  };

  const handleSend = async (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || isLoading) return;

    const userMessage = { sender: 'user', text: query };
    setChatHistory((prev) => [...prev, userMessage]);
    if (!textToSend) setInputQuery('');
    setIsLoading(true);

    let answer = null;
    if (apiKey.trim()) {
      answer = await callLiveLLM(query);
    }

    if (!answer) {
      answer = getSiteSpecificFallbackAnswer(query);
    }

    const mentorMessage = { sender: 'mentor', text: answer };
    setChatHistory((prev) => [...prev, mentorMessage]);
    setIsLoading(false);
  };

  return (
    <div className={`fixed bottom-6 right-6 font-space-grotesk ${isOpen ? 'z-50' : 'z-30'}`}>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-2.5 bg-slate-900/90 hover:bg-slate-800/95 text-slate-100 font-semibold rounded-full border border-secondary/40 shadow-[0_8px_30px_rgba(2,6,23,0.65),0_0_20px_rgba(76,215,246,0.18)] hover:border-secondary/70 hover:-translate-y-0.5 backdrop-blur-xl transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
          <span className="material-symbols-outlined text-lg text-secondary">smart_toy</span>
          <span className="hidden sm:inline text-xs tracking-wide">{lang === 'ru' ? 'ИИ-Навигатор' : 'AI Navigator'}</span>
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl w-80 sm:w-96 shadow-2xl overflow-hidden flex flex-col max-h-[520px]">
          {/* Header */}
          <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">smart_toy</span>
              <span className="font-bold text-white text-sm">{lang === 'ru' ? 'ИИ-Навигатор' : 'AI Navigator'}</span>
              {apiKey.trim() ? (
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                  Live {provider.toUpperCase()}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                  Built-in
                </span>
              )}
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[9px] font-bold uppercase tracking-wider">
                {thinkingBudget === 'deep'
                  ? <><BrainCircuit className="w-2.5 h-2.5" /> Deep</>
                  : <><Zap className="w-2.5 h-2.5" /> Fast</>}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={`p-1 rounded transition-colors ${isSettingsOpen ? 'text-amber-400' : 'text-slate-400 hover:text-white'}`}
                title="Model Settings"
              >
                <span className="material-symbols-outlined text-sm">settings</span>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
          </div>

          {/* Settings Drawer */}
          {isSettingsOpen && (
            <div className="p-4 bg-slate-950 border-b border-slate-800 text-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200 inline-flex items-center gap-1.5">
                  <Settings className="w-3.5 h-3.5 text-secondary" />
                  Live LLM Settings
                </span>
                <span className="text-[10px] text-slate-500">Free API Key</span>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Provider:</label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none"
                >
                  <option value="groq">Groq Cloud (Llama 3.3 70B - Ultra Fast)</option>
                  <option value="gemini">Google Gemini (Gemini 3.6 Flash / 3.5 Flash-Lite)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  {lang === 'ru' ? 'Бюджет мышления (Reasoning):' : 'Thinking Budget:'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setThinkingBudget('fast')}
                    className={`py-1.5 px-2 rounded-lg border text-center transition-all ${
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
                    className={`py-1.5 px-2 rounded-lg border text-center transition-all ${
                      thinkingBudget === 'deep'
                        ? 'bg-purple-500/20 border-purple-500 text-purple-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center justify-center gap-1">
                      <BrainCircuit className="w-3 h-3" />
                      {lang === 'ru' ? 'Глубокий (Deep)' : 'Deep Thinking'}
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">API Key:</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder={provider === 'groq' ? 'gsk_...' : 'AIzaSy...'}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none"
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Get free key: {provider === 'groq' ? 'console.groq.com' : 'aistudio.google.com'}
                </p>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3 text-xs">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl max-w-[88%] whitespace-pre-line ${
                  msg.sender === 'user'
                    ? 'bg-primary/20 text-slate-100 ml-auto border border-primary/30'
                    : 'bg-slate-800 text-slate-200 border border-slate-700'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="p-3 bg-slate-800/60 rounded-xl text-slate-400 text-xs italic animate-pulse">
                {lang === 'ru' ? 'ИИ-Навигатор формирует ответ...' : 'AI Navigator generating live answer...'}
              </div>
            )}
          </div>

          {/* Presets */}
          <div className="px-4 py-2 bg-slate-950/50 border-t border-slate-800/80 flex flex-wrap gap-1.5">
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-[10px] bg-slate-800 hover:bg-slate-700 text-cyan-300 px-2 py-1 rounded-lg border border-slate-700 transition-colors text-left"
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
              placeholder={lang === 'ru' ? 'Спросить о сайте...' : 'Ask about the site...'}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading}
              className="px-3 py-1.5 bg-primary text-white font-bold rounded-xl text-xs hover:bg-primary/80 transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIMentorWidget;
