import { useState, useEffect } from 'react';
import { useLanguage } from '../context/language';

const Sidebar = () => {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState('paths');

  const navItems = [
    { id: 'paths', label: t('pathways'), icon: 'route' },
    { id: 'dashboard', label: t('dashboard'), icon: 'dashboard' },
    { id: 'stack', label: t('stack'), icon: 'layers' },
    { id: 'projects', label: t('projects'), icon: 'rocket_launch' },
    { id: 'roadmap', label: t('roadmap'), icon: 'timeline' },
    { id: 'hub', label: t('community'), icon: 'groups' },
    { id: 'faq', label: t('faq'), icon: 'quiz' },
  ];

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) setActiveId(hash);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r border-white/10 bg-slate-950/80 backdrop-blur-2xl flex flex-col py-6 z-40 overflow-y-auto hidden lg:flex">
      <div className="px-6 mb-5">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">
          {lang === 'ru' ? 'Навигация' : 'Contents'}
        </div>
      </div>

      <nav className="flex-1">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`flex items-center gap-4 px-6 py-3 font-space-grotesk text-sm uppercase tracking-widest transition-all group border-l-2 ${
                isActive
                  ? 'text-secondary bg-white/[0.04] border-secondary'
                  : 'text-slate-500 border-transparent hover:text-secondary hover:bg-slate-900/50'
              }`}
            >
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon={item.icon}>
                {item.icon}
              </span>
              {item.label}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto px-6 pt-6 border-t border-secondary/10">
        <div className="flex flex-col gap-2">
          <a
            className="flex items-center gap-4 text-slate-500 hover:text-secondary font-space-grotesk text-xs uppercase tracking-widest transition-all"
            href="https://github.com/ALEVOLDON/full_roadmap_ai_enthusiast_2027/blob/main/README.md"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-sm" data-icon="description">description</span>
            {t('docs')}
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;