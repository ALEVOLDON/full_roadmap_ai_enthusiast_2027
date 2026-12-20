import { motion } from 'framer-motion';
import { useLanguage } from '../context/language';

const ProgressDashboard = ({ progress, earnedXp = 0, totalXp = 0, onExport }) => {
  const { t, lang } = useLanguage();

  const getProgressMessage = () => {
    if (progress === 0) {
      return lang === 'ru'
        ? 'Выберите трек и отметьте первую задачу, чтобы начать практический путь билдера.'
        : 'Select a path and check your first task to start your builder journey.';
    }
    if (progress < 25) {
      return lang === 'ru'
        ? 'Отличный старт! Первые фундаментальные блоки и шаблоны уже в работе.'
        : 'Solid start! Fundamental concepts and starter templates are underway.';
    }
    if (progress < 75) {
      return lang === 'ru'
        ? 'Уверенный прогресс в освоении RAG, FastMCP и агентных архитектур.'
        : 'Steady progress across RAG, FastMCP, and autonomous agent patterns.';
    }
    if (progress < 100) {
      return lang === 'ru'
        ? 'Финальный рубеж! Вы завершаете сборку всех 6 практических проектов.'
        : 'Final stretch! Completing production engineering across all 6 projects.';
    }
    return lang === 'ru'
      ? 'Все этапы и практические проекты дорожной карты успешно закрыты!'
      : 'All roadmap stages and practical projects are successfully completed!';
  };

  return (
    <section id="dashboard" className="mb-section-gap scroll-mt-24">
      <div className="glass-panel p-6 sm:p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
        <div className="z-10 text-center md:text-left">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">{t('overallCompletion')}</h2>
          <p className="text-lg text-on-surface-variant mb-6 max-w-md font-body-lg">
            {getProgressMessage()}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              onClick={onExport}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-secondary/40 bg-secondary/10 text-secondary hover:bg-secondary/20 transition-all text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm" data-icon="download">download</span>
              {t('exportProgress')}
            </button>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold font-space-grotesk tracking-wider">
              <span className="material-symbols-outlined text-sm">bolt</span>
              {earnedXp.toLocaleString()} / {totalXp.toLocaleString()} {t('xp')}
            </div>
          </div>
        </div>

        <div className="relative w-64 h-64 flex items-center justify-center group [perspective:900px]">
          <div
            className="pointer-events-none absolute -inset-3 flex items-center justify-center"
            style={{ transform: 'rotateX(68deg) rotateY(-14deg)', transformStyle: 'preserve-3d' }}
          >
            <motion.div
              animate={{ rotateZ: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full border-2 border-dashed border-secondary/45 shadow-[0_0_18px_rgba(76,215,246,0.25)]"
            />
          </div>
          <div
            className="pointer-events-none absolute -inset-1 flex items-center justify-center"
            style={{ transform: 'rotateX(64deg) rotateY(22deg)', transformStyle: 'preserve-3d' }}
          >
            <motion.div
              animate={{ rotateZ: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full border border-primary/40"
            />
          </div>
          <motion.div
            whileHover={{ rotateX: 12, rotateY: -12, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-container-highest" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeWidth="8"></circle>
              <motion.circle
                initial={{ strokeDashoffset: 691 }}
                animate={{ strokeDashoffset: 691 - (691 * progress) / 100 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="text-primary drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]"
                cx="128"
                cy="128"
                fill="transparent"
                r="110"
                stroke="currentColor"
                strokeDasharray="691"
                strokeWidth="8"
                strokeLinecap="round"
              ></motion.circle>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl text-on-surface font-bold font-space-grotesk">{progress}%</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{t('overallCompletion')}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgressDashboard;