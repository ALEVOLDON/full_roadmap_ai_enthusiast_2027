import { useState } from 'react';
import {
  BookOpen,
  Target,
  Lightbulb,
  Wrench,
  ClipboardCheck,
  ShieldCheck,
  Lock,
  ArrowRightCircle,
  Check,
  Copy,
  HelpCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Award,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/language';

const LESSON_CHECKS_KEY = 'ai_roadmap_2026_lesson_checks';

function loadLessonState(stepId) {
  if (!stepId) return { checked: [], answers: {} };
  try {
    const raw = localStorage.getItem(LESSON_CHECKS_KEY);
    if (!raw) return { checked: [], answers: {} };
    const all = JSON.parse(raw);
    return {
      checked: Array.isArray(all?.[stepId]?.checked) ? all[stepId].checked : [],
      answers: all?.[stepId]?.answers && typeof all[stepId].answers === 'object' ? all[stepId].answers : {},
    };
  } catch {
    return { checked: [], answers: {} };
  }
}

function saveLessonState(stepId, checkedSet, answers) {
  if (!stepId) return;
  try {
    const raw = localStorage.getItem(LESSON_CHECKS_KEY);
    const all = raw ? JSON.parse(raw) : {};
    all[stepId] = {
      checked: Array.from(checkedSet),
      answers,
    };
    localStorage.setItem(LESSON_CHECKS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
}

export const LessonModal = ({
  isOpen,
  onClose,
  step,
  pathId,
  onToggleStep,
  lessonIndex,
  totalLessons,
  trackLabel,
  onPrev,
  onNext,
  onOpenCertificate,
}) => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [revealedHints, setRevealedHints] = useState(0);
  const [checkedItems, setCheckedItems] = useState(() => new Set(loadLessonState(step?.id).checked));
  const [quizAnswers, setQuizAnswers] = useState(() => loadLessonState(step?.id).answers);

  if (!isOpen || !step || !step.lesson) return null;

  const lesson = step.lesson;
  const title = lesson.title[lang] || lesson.title.en || step.label[lang] || step.label.en;
  const why = lesson.why[lang] || lesson.why.en;
  const concept = lesson.concept[lang] || lesson.concept.en;
  const exercise = lesson.exercise[lang] || lesson.exercise.en;
  const nextStep = lesson.nextStep[lang] || lesson.nextStep.en;
  const hints = Array.isArray(lesson.hints) ? lesson.hints : [];
  const checklist = lesson.checklist || [];
  const quiz = lesson.quiz || [];

  const checklistDone = checklist.length === 0 || checkedItems.size >= checklist.length;
  const solvedQuizCount = quiz.filter((q, idx) => quizAnswers[idx] === q.correctIndex).length;
  const quizDone = quiz.length === 0 || solvedQuizCount === quiz.length;
  const canComplete = step.completed || (checklistDone && quizDone);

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
      saveLessonState(step.id, next, quizAnswers);
      return next;
    });
  };

  const selectQuizOption = (qIdx, optIdx) => {
    setQuizAnswers((prev) => {
      const next = { ...prev, [qIdx]: optIdx };
      saveLessonState(step.id, checkedItems, next);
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
                {typeof lessonIndex === 'number' && totalLessons
                  ? (lang === 'ru'
                      ? `Урок ${lessonIndex + 1} из ${totalLessons}${trackLabel ? ` · ${trackLabel}` : ''}`
                      : `Lesson ${lessonIndex + 1} of ${totalLessons}${trackLabel ? ` · ${trackLabel}` : ''}`)
                  : (lang === 'ru' ? 'Практический мини-урок' : 'Hands-on Mini-Lesson')}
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

        {typeof lessonIndex === 'number' && totalLessons > 0 && (
          <div className="h-1 bg-slate-800/80 w-full shrink-0">
            <div
              className="h-full bg-gradient-to-r from-primary via-secondary to-tertiary transition-all duration-300"
              style={{ width: `${Math.round(((lessonIndex + 1) / totalLessons) * 100)}%` }}
            />
          </div>
        )}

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

            {hints.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedHints((prev) => (prev < hints.length ? prev + 1 : 0))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/30 rounded-lg px-3 py-1.5 transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {revealedHints === 0
                        ? (lang === 'ru' ? 'Показать подсказку' : 'Show Hint')
                        : revealedHints < hints.length
                          ? (lang === 'ru' ? 'Следующая подсказка' : 'Next Hint')
                          : (lang === 'ru' ? 'Скрыть подсказки' : 'Hide Hints')}
                    </span>
                    <span className="font-mono text-[11px] text-amber-400/90">
                      ({revealedHints}/{hints.length})
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        revealedHints > 0 && revealedHints === hints.length ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {revealedHints > 0 && (
                  <div className="space-y-2">
                    {hints.slice(0, revealedHints).map((hint, idx) => (
                      <div
                        key={idx}
                        className="text-xs text-amber-100/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2 leading-relaxed"
                      >
                        <span className="font-bold text-amber-300 mr-1.5">
                          {lang === 'ru' ? `Подсказка ${idx + 1}:` : `Hint ${idx + 1}:`}
                        </span>
                        {hint[lang] || hint.en}
                      </div>
                    ))}
                  </div>
                )}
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

          {/* Section 5: Knowledge Check Quiz */}
          {quiz.length > 0 && (
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-cyan-400 text-xs uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  {lang === 'ru' ? 'Подтверждение: Мини-проверка знаний' : 'Verify: Knowledge Check'}
                </h4>
                <span className={`text-[11px] font-mono ${quizDone ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>
                  {solvedQuizCount} / {quiz.length}
                </span>
              </div>

              <div className="space-y-4">
                {quiz.map((q, qIdx) => {
                  const selectedOpt = quizAnswers[qIdx];
                  const isCorrect = selectedOpt === q.correctIndex;
                  const isWrong = selectedOpt !== undefined && !isCorrect;

                  return (
                    <div key={qIdx} className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5 space-y-2.5">
                      <p className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                        {qIdx + 1}. {q.question[lang] || q.question.en}
                      </p>
                      <div className="space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = selectedOpt === optIdx;
                          const isRightChoice = isSelected && optIdx === q.correctIndex;
                          const isWrongChoice = isSelected && optIdx !== q.correctIndex;

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => selectQuizOption(qIdx, optIdx)}
                              className={`w-full text-left flex items-start gap-2.5 text-xs p-2.5 rounded-lg border transition-all cursor-pointer ${
                                isRightChoice
                                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                                  : isWrongChoice
                                    ? 'bg-rose-500/15 border-rose-500/50 text-rose-200'
                                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/70 hover:text-white'
                              }`}
                            >
                              <span
                                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                                  isRightChoice
                                    ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                                    : isWrongChoice
                                      ? 'bg-rose-500 border-rose-400 text-white'
                                      : 'border-slate-600 bg-slate-900'
                                }`}
                              >
                                {isRightChoice && <Check className="w-2.5 h-2.5" />}
                                {isWrongChoice && <X className="w-2.5 h-2.5" />}
                              </span>
                              <span>{opt[lang] || opt.en}</span>
                            </button>
                          );
                        })}
                      </div>

                      {isCorrect && q.explanation && (
                        <p className="text-[11px] text-emerald-300/90 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-1.5">
                          {q.explanation[lang] || q.explanation.en}
                        </p>
                      )}
                      {isWrong && (
                        <p className="text-[11px] text-rose-300/90 bg-rose-500/10 border border-rose-500/20 rounded-lg px-2.5 py-1.5">
                          {q.hint
                            ? `${lang === 'ru' ? 'Не совсем точно — ' : 'Not quite — '}${q.hint[lang] || q.hint.en}`
                            : (lang === 'ru'
                                ? 'Не совсем точно — перечитайте ключевой концепт и попробуйте другой вариант.'
                                : 'Not quite — review the core concept above and try another option.')}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 6: Next Step */}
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

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="px-3 py-2 text-xs font-semibold rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                {lang === 'ru' ? 'Назад' : 'Prev'}
              </button>
            )}
            {!step.completed && !canComplete && (
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                {lang === 'ru'
                  ? `Чеклист ${checkedItems.size}/${checklist.length} · Квиз ${solvedQuizCount}/${quiz.length}`
                  : `Checklist ${checkedItems.size}/${checklist.length} · Quiz ${solvedQuizCount}/${quiz.length}`}
              </span>
            )}
            <button
              type="button"
              disabled={!canComplete}
              onClick={() => {
                if (!canComplete) return;
                onToggleStep(pathId, step.id);
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                step.completed
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer'
                  : canComplete
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:scale-105 cursor-pointer'
                    : 'bg-slate-800/80 border border-slate-700 text-slate-500 cursor-not-allowed'
              }`}
              title={
                !canComplete
                  ? (lang === 'ru'
                      ? 'Отметьте все пункты чеклиста и ответьте верно на вопросы проверки'
                      : 'Complete all checklist items and answer all quiz questions correctly')
                  : undefined
              }
            >
              {step.completed ? (
                <span className="material-symbols-outlined text-sm">verified</span>
              ) : canComplete ? (
                <span className="material-symbols-outlined text-sm">task_alt</span>
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              {step.completed
                ? (lang === 'ru' ? 'Подтверждено' : 'Verified')
                : canComplete
                  ? (lang === 'ru' ? 'Подтвердить прохождение' : 'Verify & Complete')
                  : (lang === 'ru' ? 'Пройдите проверку' : 'Pass Verification')}
            </button>
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1 cursor-pointer ${
                  step.completed
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:scale-105'
                    : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700'
                }`}
              >
                {lang === 'ru' ? 'Следующий урок' : 'Next Lesson'}
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
            {step.completed && !onNext && (
              <button
                type="button"
                onClick={() => {
                  if (onOpenCertificate) {
                    onClose();
                    onOpenCertificate();
                  } else {
                    onClose();
                  }
                }}
                className="px-3.5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 hover:scale-105 transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <Award className="w-3.5 h-3.5" />
                {onOpenCertificate
                  ? (lang === 'ru' ? 'Получить сертификат' : 'Get Certificate')
                  : (lang === 'ru' ? 'Завершить курс' : 'Finish Course')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonModal;
