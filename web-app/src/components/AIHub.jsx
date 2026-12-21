import { BookOpen, FolderGit2, GitPullRequest, MessageSquarePlus, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/language';

const REPO_URL = 'https://github.com/ALEVOLDON/full_roadmap_ai_enthusiast_2027';

const AIHub = () => {
  const { lang } = useLanguage();

  const header = lang === 'ru'
    ? { eyebrow: 'Репозиторий', title: 'Материалы и открытый код', meta: '15 уроков · 6 проектов · MIT · Offline-ready' }
    : { eyebrow: 'Repository', title: 'Resources & Source Code', meta: '15 lessons · 6 projects · MIT · Offline-ready' };

  const links = [
    {
      href: `${REPO_URL}/tree/main/lessons`,
      icon: BookOpen,
      accent: 'text-primary',
      title: lang === 'ru' ? '15 уроков (Markdown)' : '15 Lessons (Markdown)',
      desc: lang === 'ru' ? 'RU + EN версии со спойлерами-подсказками' : 'RU + EN guides with collapsible hints',
    },
    {
      href: `${REPO_URL}/tree/main/projects`,
      icon: FolderGit2,
      accent: 'text-secondary',
      title: lang === 'ru' ? '6 стартовых проектов' : '6 Starter Projects',
      desc: lang === 'ru' ? 'Запуск в --demo без API-ключей' : 'Runnable in --demo with zero keys',
    },
    {
      href: `${REPO_URL}/issues`,
      icon: MessageSquarePlus,
      accent: 'text-tertiary',
      title: lang === 'ru' ? 'Issues и идеи' : 'Issues & Ideas',
      desc: lang === 'ru' ? 'Предложить урок или сообщить об ошибке' : 'Suggest a lesson or report a bug',
    },
    {
      href: `${REPO_URL}/pulls`,
      icon: GitPullRequest,
      accent: 'text-amber-400',
      title: 'Pull Requests',
      desc: lang === 'ru' ? 'Улучшить переводы, код или тесты' : 'Contribute fixes, docs, or tests',
    },
  ];

  return (
    <section id="hub" className="mb-16 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 block mb-1">
            {header.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{header.title}</h2>
        </div>
        <span className="text-xs font-mono text-slate-400">{header.meta}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-5 border-white/10 hover:border-white/25 hover:bg-white/[0.04] transition-all group flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <Icon className={`w-5 h-5 ${item.accent} shrink-0`} />
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 mb-1">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default AIHub;
