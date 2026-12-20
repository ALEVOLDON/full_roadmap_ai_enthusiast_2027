import { useState } from 'react';
import { Compass, BookOpen, Share2, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/language';

const Header = ({ onOpenCheatSheet, onOpenShare, onOpenQuiz }) => {
  const { lang, toggleLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'paths', label: t('pathways') },
    { id: 'dashboard', label: t('dashboard') },
    { id: 'stack', label: t('stack') },
    { id: 'projects', label: t('projects') },
    { id: 'roadmap', label: t('roadmap') },
    { id: 'hub', label: t('community') },
    { id: 'faq', label: t('faq') },
  ];

  const actionBtnClass =
    'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/20 text-slate-200 hover:text-white transition-all text-xs font-medium cursor-pointer whitespace-nowrap';

  return (
    <>
      <header className="fixed top-0 w-full border-b border-white/10 bg-slate-900/75 backdrop-blur-xl flex justify-between items-center px-3 sm:px-8 h-16 max-w-full mx-auto z-50 font-space-grotesk tracking-tight">
        <div className="flex items-center gap-2 sm:gap-7 min-w-0">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-slate-300 hover:text-white p-1 flex-shrink-0 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a href="#" className="flex items-center gap-1.5 sm:gap-2 font-bold text-slate-100 hover:text-white transition-colors whitespace-nowrap min-w-0">
            <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-primary to-secondary shadow-[0_0_10px_rgba(76,215,246,0.7)] shrink-0"></span>
            <span className="text-sm sm:text-lg tracking-tight">AI Roadmap</span>
            <span className="hidden sm:inline-block text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-md bg-primary/15 text-primary border border-primary/25">
              2027
            </span>
          </a>

          <nav className="hidden lg:flex gap-6 flex-shrink-0">
            <a className="text-slate-100 text-sm font-medium hover:text-primary transition-colors" href="#paths">{t('pathways')}</a>
            <a className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors" href="#stack">{t('stack')}</a>
            <a className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors" href="#projects">{t('projects')}</a>
            <a className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors" href="#hub">{t('community')}</a>
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <button
            onClick={onOpenQuiz}
            className={actionBtnClass}
            title={lang === 'ru' ? 'Подобрать трек' : 'Find Path Quiz'}
          >
            <Compass className="w-3.5 h-3.5 text-primary" />
            <span className="hidden md:inline">{lang === 'ru' ? 'Тест' : 'Quiz'}</span>
          </button>

          <button
            onClick={onOpenCheatSheet}
            className={actionBtnClass}
            title={t('cheatSheet')}
          >
            <BookOpen className="w-3.5 h-3.5 text-secondary" />
            <span className="hidden md:inline">{lang === 'ru' ? 'Шпаргалка' : 'Cheat Sheet'}</span>
          </button>

          <button
            onClick={onOpenShare}
            className={actionBtnClass}
            title={t('shareProgress')}
          >
            <Share2 className="w-3.5 h-3.5 text-tertiary" />
            <span className="hidden sm:inline">{lang === 'ru' ? 'Прогресс' : 'Share'}</span>
          </button>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-primary/25 bg-primary/10 hover:bg-primary/20 text-primary hover:text-white transition-all text-xs font-bold tracking-wider uppercase cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === 'en' ? 'RU' : 'EN'}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          <div className="relative w-4/5 max-w-xs bg-slate-900 border-r border-white/10 h-full p-6 pt-20 flex flex-col z-50 overflow-y-auto">
            <nav className="space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-secondary text-base font-space-grotesk font-medium tracking-wide py-2 border-b border-white/5"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-white/10 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuiz();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200 font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-primary" />
                {lang === 'ru' ? 'Подобрать трек' : 'Find Path Quiz'}
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenCheatSheet();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200 font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-secondary" />
                {t('cheatSheet')}
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenShare();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200 font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-tertiary" />
                {t('shareProgress')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
