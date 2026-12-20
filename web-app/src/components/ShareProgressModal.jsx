import { useState, useRef } from 'react';
import { useLanguage } from '../context/language';

export const ShareProgressModal = ({
  isOpen,
  onClose,
  overallProgress,
  pathProgresses,
  onResetProgress,
  onImportProgress,
}) => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [importStatus, setImportStatus] = useState(null);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const markdownText = `**My AI Roadmap 2027 Progress**\n` +
    `Overall Completion: ${overallProgress}%\n` +
    `• Beginner Path: ${pathProgresses.beginner || 0}%\n` +
    `• Developer Path: ${pathProgresses.developer || 0}%\n` +
    `• Money Path: ${pathProgresses.money || 0}%\n\n` +
    `Track your AI journey: https://alevoldon.github.io/full_roadmap_ai_enthusiast_2027/`;

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJson = () => {
    const exportState = {
      version: "2027.1",
      exportedAt: new Date().toISOString(),
      projects: JSON.parse(localStorage.getItem('ai_roadmap_2026_projects') || '[]'),
      pathsState: JSON.parse(localStorage.getItem('ai_roadmap_2026_paths_state') || '[]'),
      timelineState: JSON.parse(localStorage.getItem('ai_roadmap_2026_timeline_state') || '[]'),
      lessonChecks: JSON.parse(localStorage.getItem('ai_roadmap_2026_lesson_checks') || '{}'),
      selectedPath: localStorage.getItem('ai_roadmap_2026_path') || 'developer',
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportState, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ai_roadmap_progress_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (!parsed.projects && !parsed.pathsState && !parsed.timelineState) {
          throw new Error("Invalid roadmap backup JSON format");
        }

        if (parsed.projects) localStorage.setItem('ai_roadmap_2026_projects', JSON.stringify(parsed.projects));
        if (parsed.pathsState) localStorage.setItem('ai_roadmap_2026_paths_state', JSON.stringify(parsed.pathsState));
        if (parsed.timelineState) localStorage.setItem('ai_roadmap_2026_timeline_state', JSON.stringify(parsed.timelineState));
        if (parsed.lessonChecks) localStorage.setItem('ai_roadmap_2026_lesson_checks', JSON.stringify(parsed.lessonChecks));
        if (parsed.selectedPath) localStorage.setItem('ai_roadmap_2026_path', parsed.selectedPath);

        if (onImportProgress) {
          onImportProgress(parsed);
        }

        setImportStatus({
          type: 'success',
          message: lang === 'ru' ? 'Прогресс успешно импортирован!' : 'Progress successfully imported!',
        });
        setTimeout(() => {
          setImportStatus(null);
          onClose();
        }, 1500);
      } catch (err) {
        setImportStatus({
          type: 'error',
          message: lang === 'ru' ? `Ошибка импорта: ${err.message}` : `Import failed: ${err.message}`,
        });
        setTimeout(() => setImportStatus(null), 3000);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <h3 className="text-xl font-bold text-white mb-2">{t('shareProgress')}</h3>
        <p className="text-sm text-slate-400 mb-4">
          {lang === 'ru' ? 'Поделитесь своими достижениями или экспортируйте/импортируйте состояние.' : 'Share your achievements or backup/restore your progress.'}
        </p>

        <div className="bg-slate-950/60 rounded-xl p-4 font-mono text-xs text-slate-300 border border-slate-800 mb-6 whitespace-pre-wrap">
          {markdownText}
        </div>

        {importStatus && (
          <div className={`mb-4 p-3 rounded-xl text-xs flex items-center gap-2 ${
            importStatus.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
          }`}>
            <span className="material-symbols-outlined text-sm">
              {importStatus.type === 'success' ? 'check_circle' : 'error'}
            </span>
            {importStatus.message}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleCopy}
            className="flex-1 min-w-[140px] px-3.5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">{copied ? 'check' : 'content_copy'}</span>
            {copied ? t('copied') : t('copyMarkdown')}
          </button>
          
          <button
            onClick={handleExportJson}
            className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
            title={lang === 'ru' ? 'Скачать файл с прогрессом' : 'Download JSON backup'}
          >
            <span className="material-symbols-outlined text-sm">download</span>
            {t('exportJson')}
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
            title={lang === 'ru' ? 'Восстановить прогресс из JSON' : 'Restore progress from JSON'}
          >
            <span className="material-symbols-outlined text-sm">upload_file</span>
            {t('importJson')}
          </button>

          <button
            onClick={() => {
              if (confirm(lang === 'ru' ? 'Вы уверены, что хотите сбросить весь прогресс?' : 'Are you sure you want to reset all progress?')) {
                onResetProgress();
                onClose();
              }
            }}
            className="px-3.5 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-medium rounded-xl border border-rose-500/20 transition-colors flex items-center gap-1.5"
            title={t('resetProgress')}
          >
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            {t('resetProgress')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareProgressModal;
