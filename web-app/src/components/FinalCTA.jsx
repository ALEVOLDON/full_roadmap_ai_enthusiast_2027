import { ArrowRight, Award, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/language';

const REPO_URL = 'https://github.com/ALEVOLDON/full_roadmap_ai_enthusiast_2027';

const FinalCTA = ({ onStartCourse, onOpenCertificate, completedSteps = 0, totalLessons = 15, nextLessonTitle }) => {
  const { lang } = useLanguage();

  const isStarted = completedSteps > 0 && completedSteps < totalLessons;
  const isFinished = totalLessons > 0 && completedSteps >= totalLessons;

  const heading = isFinished
    ? (lang === 'ru' ? `Все ${totalLessons} уроков пройдены` : `All ${totalLessons} lessons completed`)
    : isStarted
      ? (lang === 'ru' ? `Пройдено ${completedSteps} из ${totalLessons} уроков` : `${completedSteps} of ${totalLessons} lessons completed`)
      : (lang === 'ru' ? `Готовы начать? ${totalLessons} уроков и 6 проектов` : `Ready to build? ${totalLessons} lessons & 6 projects`);

  const subtitle = isFinished
    ? (lang === 'ru' ? 'Можно перечитать любой урок или открыть исходники проектов на GitHub.' : 'Review any lesson or jump into the starter projects on GitHub.')
    : nextLessonTitle
      ? `${lang === 'ru' ? 'Следующий урок:' : 'Next lesson:'} ${nextLessonTitle}`
      : (lang === 'ru' ? 'Проходите уроки по порядку — без регистрации и платных API-ключей.' : 'Work through each step in order — no sign-up or paid API keys required.');

  const buttonLabel = isFinished
    ? (lang === 'ru' ? 'Повторить с урока 1' : 'Review from Lesson 1')
    : isStarted
      ? (lang === 'ru' ? `Продолжить (${completedSteps + 1}/${totalLessons})` : `Continue (${completedSteps + 1}/${totalLessons})`)
      : (lang === 'ru' ? 'Начать курс' : 'Start Course');

  return (
    <section className="mb-12">
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">{heading}</h2>
          <p className="text-xs sm:text-sm text-slate-400 truncate">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isFinished && onOpenCertificate && (
            <button
              type="button"
              onClick={onOpenCertificate}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/20 hover:opacity-95 transition-all cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>{lang === 'ru' ? 'Получить сертификат' : 'Get Certificate'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => (onStartCourse ? onStartCourse() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              isFinished
                ? 'border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white'
                : 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:opacity-95'
            }`}
          >
            <span>{buttonLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {!isFinished && onOpenCertificate && (
            <button
              type="button"
              onClick={onOpenCertificate}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-all cursor-pointer"
              title={lang === 'ru' ? 'Предпросмотр бесплатного сертификата' : 'Preview free certificate'}
            >
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === 'ru' ? 'Сертификат' : 'Certificate'}</span>
            </button>
          )}

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-all"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
