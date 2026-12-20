import { useState } from 'react';
import { BookOpen, Target, Lightbulb, Wrench, ClipboardCheck, ArrowRightCircle, Check, Copy, X } from 'lucide-react';
import { useLanguage } from '../context/language';

export const LessonModal = ({ isOpen, onClose, step, pathId, onToggleStep }) => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [checkedItems, setCheckedItems] = useState(() => new Set());

  if (!isOpen || !step || !step.lesson) return null;

  const lesson = step.lesson;
  const title = lesson.title[lang] || lesson.title.en || step.label[lang] || step.label.en;
  const why = lesson.why[lang] || lesson.why.en;
  const concept = lesson.concept[lang] || lesson.concept.en;
  const exercise = lesson.exercise[lang] || lesson.exercise.en;
  const nextStep = lesson.nextStep[lang] || lesson.nextStep.en;

  const handleCopy = () => {
    if (!lesson.snippet) return;
    navigator.clipboard.writeText(lesson.snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleCheck = (idx) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl relative my-8 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-slate-950/90 p-5 border-b border-slate-800 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
              <BookOpen className="w-4 h-4" />
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary font-inter block">
                {lang === 'ru' ? 'Практический мини-урок' : 'Hands-on Mini-Lesson'}
              </span>
              <h3 className="text-lg font-bold text-white font-space-grotesk">{title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close lesson"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 space-y-6 overflow-y-auto font-space-grotesk text-sm">
          {/* Section 1: Why */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
            <h4 className="font-bold text-primary text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 shrink-0" />
              {lang === 'ru' ? 'Зачем это нужно в 2027 году' : 'Why This Matters in 2027'}
            </h4>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">{why}</p>
          </div>

          {/* Section 2: Concept */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <h4 className="font-bold text-secondary text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 shrink-0" />
              {lang === 'ru' ? 'Ключевой концепт' : 'Core Concept'}
            </h4>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">{concept}</p>
          </div>

          {/* Section 3: Build (Exercise) */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4">
            <h4 className="font-bold text-amber-400 text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
              <Wrench className="w-4 h-4 shrink-0" />
              {lang === 'ru' ? 'Собери: Практическое задание' : 'Build: Hands-on Exercise'}
            </h4>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm mb-3">{exercise}</p>

            {lesson.snippet && (
              <div className="relative mt-2">
                <pre className="bg-slate-950 rounded-lg p-3 font-mono text-xs text-slate-200 border border-slate-800 overflow-x-auto whitespace-pre-wrap">
                  {lesson.snippet}
                </pre>
                <button
                  onClick={handleCopy}
                  className="absolute top-2 right-2 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] rounded flex items-center gap-1 border border-slate-700 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-tertiary" /> : <Copy className="w-3 h-3" />}
                  {copied ? t('copied') : (lang === 'ru' ? 'Копировать' : 'Copy')}
                </button>
              </div>
            )}
          </div>

          {/* Section 4: Verify Checklist */}
          {lesson.checklist && lesson.checklist.length > 0 && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-emerald-400 text-xs uppercase tracking-wider flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 shrink-0" />
                  {lang === 'ru' ? 'Проверь: Чеклист самопроверки' : 'Verify: Self-Checklist'}
                </h4>
                <span className="text-[11px] font-mono text-slate-400">
                  {checkedItems.size} / {lesson.checklist.length}
                </span>
              </div>
              <div className="space-y-2">
                {lesson.checklist.map((item, idx) => {
                  const isChecked = checkedItems.has(idx);
                  return (
                    <div
                      key={idx}
                      role="checkbox"
                      aria-checked={isChecked}
                      tabIndex={0}
                      onClick={() => toggleCheck(idx)}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          toggleCheck(idx);
                        }
                      }}
                      className={`flex items-start gap-2.5 text-xs p-2 rounded-lg cursor-pointer transition-all border ${
                        isChecked
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                          : 'bg-slate-900/50 border-slate-800/80 text-slate-300 hover:bg-slate-800/60 hover:text-white'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] mt-0.5 shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold'
                            : 'border-slate-600 bg-slate-800 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      <span className={isChecked ? 'line-through opacity-80' : ''}>
                        {item[lang] || item.en}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 5: Next Step */}
          <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary shrink-0">
              <ArrowRightCircle className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                {lang === 'ru' ? 'Что дальше' : 'Next Step'}
              </span>
              <p className="text-xs text-slate-300">{nextStep}</p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 sticky bottom-0 z-10">
          {step.url && (
            <a
              href={step.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">open_in_new</span>
              {lang === 'ru' ? 'Открыть урок в GitHub' : 'View on GitHub'}
            </a>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => {
                onToggleStep(pathId, step.id);
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                step.completed
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30'
                  : 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:scale-105'
              }`}
            >
              <span className="material-symbols-outlined text-sm">
                {step.completed ? 'check_circle' : 'task_alt'}
              </span>
              {step.completed
                ? (lang === 'ru' ? 'Завершено' : 'Completed')
                : (lang === 'ru' ? 'Отметить пройденным' : 'Mark as Done')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonModal;
