import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { useLanguage } from '../context/language';
import TiltCard from './TiltCard';

const PathSelector = ({ paths, selectedPath, onSelect, onToggleStep, onOpenLesson, nextStepId }) => {
  const { lang, t } = useLanguage();

  const getColorClasses = (color) => {
    switch (color) {
      case 'primary': return { text: 'text-primary', border: 'border-primary', glow: 'glow-border-purple', bg: 'bg-primary' };
      case 'secondary': return { text: 'text-secondary', border: 'border-secondary', glow: 'glow-border-cyan', bg: 'bg-secondary' };
      case 'tertiary': return { text: 'text-tertiary', border: 'border-tertiary', glow: 'glow-border-emerald', bg: 'bg-tertiary' };
      default: return { text: 'text-white', border: 'border-white', glow: '', bg: 'bg-white' };
    }
  };

  return (
    <div id="paths" className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start scroll-mt-24">
      {paths.map((path) => {
        const colors = getColorClasses(path.color);
        const isActive = selectedPath === path.id;
        
        return (
          <TiltCard
            key={path.id}
            onClick={() => onSelect(path.id)}
            className={`glass-panel p-7 cursor-pointer ${
              isActive ? `${colors.glow}` : 'hover:border-white/15'
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <div className={`text-[10px] font-bold uppercase tracking-[0.2em] ${colors.text}`}>{path.level[lang] || path.level}</div>
              {isActive && (
                <span className={`px-2 py-0.5 rounded ${path.color === 'secondary' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'} text-[8px] font-bold uppercase tracking-widest`}>{t('active')}</span>
              )}
            </div>
            
            <h3 className="text-2xl font-bold mb-2">{path.title[lang] || path.title}</h3>
            <p className="text-on-surface-variant text-sm mb-6 font-body-md">{path.description[lang] || path.description}</p>
            
            {/* Nested Steps */}
            <div className="space-y-4 mb-8 relative pl-4">
              <div className={`absolute left-0 top-2 bottom-2 w-[1px] ${colors.bg}/30 opacity-30`}></div>
              {path.steps.map((step) => {
                const handleActivateStep = (e) => {
                  e.stopPropagation();
                  if (step.lesson) {
                    onOpenLesson(step, path.id);
                  } else {
                    onToggleStep(path.id, step.id);
                  }
                };

                return (
                <div 
                  key={step.id} 
                  role={step.lesson ? 'button' : 'checkbox'}
                  aria-checked={step.lesson ? undefined : step.completed}
                  tabIndex={0}
                  onClick={handleActivateStep}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      handleActivateStep(e);
                    }
                  }}
                  title={
                    step.lesson
                      ? (lang === 'ru'
                          ? 'Откройте урок и пройдите проверку, чтобы отметить его'
                          : 'Open lesson and pass verification to mark complete')
                      : undefined
                  }
                  className="relative flex items-center justify-between group/step cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary/50 rounded-lg p-1 -m-1"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3.5 h-3.5 rounded flex items-center justify-center transition-all z-10 shrink-0 ${
                      step.completed ? `${colors.bg} shadow-[0_0_8px_rgba(168,85,247,0.4)]` : 'border border-white/20 group-hover/step:border-primary/60'
                    }`}>
                      {step.completed && (
                        <span className="material-symbols-outlined text-slate-900 font-bold text-[9px]" data-icon="check">check</span>
                      )}
                    </div>
                    <span className={`text-xs font-medium transition-colors ${
                      step.completed ? colors.text : 'text-slate-400 group-hover/step:text-white'
                    }`}>
                      {step.label[lang] || step.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {!step.completed && nextStepId === step.id && (
                      <span className="px-1.5 py-0.5 rounded bg-secondary/20 border border-secondary/40 text-secondary text-[9px] font-bold uppercase tracking-wider">
                        {lang === 'ru' ? 'Далее' : 'Next'}
                      </span>
                    )}
                    {step.lesson && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLesson(step, path.id);
                        }}
                        className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
                          step.completed
                            ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                            : 'bg-white/[0.05] hover:bg-primary/20 text-slate-200 hover:text-primary border-white/10 hover:border-primary/30'
                        }`}
                        title={lang === 'ru' ? 'Открыть интерактивный мини-урок' : 'Open Hands-on Lesson'}
                      >
                        <BookOpen className={`w-3 h-3 ${step.completed ? 'text-emerald-400' : 'text-primary'}`} />
                        <span>
                          {step.completed
                            ? (lang === 'ru' ? 'Пройден' : 'Review')
                            : (lang === 'ru' ? 'Урок' : 'Lesson')}
                        </span>
                      </button>
                    )}
                    {step.url && (
                      <a
                        href={step.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-slate-500 hover:text-secondary opacity-75 sm:opacity-0 sm:group-hover/step:opacity-100 transition-opacity flex items-center p-1.5"
                        title={t('studyMaterial')}
                      >
                        <span className="material-symbols-outlined text-xs" data-icon="open_in_new">open_in_new</span>
                      </a>
                    )}
                  </div>
                </div>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${path.progress}%` }}
                className={`h-full ${colors.bg} shadow-[0_0_10px_rgba(168,85,247,0.5)]`}
              ></motion.div>
            </div>
          </TiltCard>
        );
      })}
    </div>
  );
};

export default PathSelector;
