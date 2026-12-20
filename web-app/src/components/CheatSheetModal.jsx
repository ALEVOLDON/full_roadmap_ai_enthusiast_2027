import { useState } from 'react';
import { BookOpen, Plug, BrainCircuit, Zap, SlidersHorizontal, Copy, Check, X } from 'lucide-react';
import { useLanguage } from '../context/language';
import { cheatSheets } from '../data/content';

const renderSheetIcon = (iconKey) => {
  const cls = 'w-4 h-4';
  switch (iconKey) {
    case 'plug': return <Plug className={`${cls} text-secondary`} />;
    case 'brain': return <BrainCircuit className={`${cls} text-primary`} />;
    case 'zap': return <Zap className={`${cls} text-amber-400`} />;
    case 'sliders': return <SlidersHorizontal className={`${cls} text-tertiary`} />;
    default: return <BookOpen className={`${cls} text-secondary`} />;
  }
};

export const CheatSheetModal = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguage();
  const [copiedIdx, setCopiedIdx] = useState(null);
  const sheets = cheatSheets[lang] || cheatSheets.en;

  if (!isOpen) return null;

  const handleCopy = (code, idx) => {
    navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-2xl w-full shadow-2xl relative max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close cheat sheet"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary">
            <BookOpen className="w-4 h-4" />
          </span>
          {t('cheatSheet')}
        </h3>
        <p className="text-sm text-slate-400 mb-6">
          {lang === 'ru' ? 'Ключевые концепции и шаблоны кода 2027 года.' : 'Key 2027 architecture patterns and code snippets.'}
        </p>

        <div className="space-y-6">
          {sheets.map((sheet, index) => (
            <div key={index} className="bg-slate-950/60 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center">
                    {renderSheetIcon(sheet.icon)}
                  </span>
                  <h4 className="font-semibold text-slate-200">{sheet.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(sheet.code, index)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-[11px] font-medium text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  {copiedIdx === index ? <Check className="w-3 h-3 text-tertiary" /> : <Copy className="w-3 h-3" />}
                  {copiedIdx === index ? t('copied') : (lang === 'ru' ? 'Копировать' : 'Copy')}
                </button>
              </div>
              <p className="text-xs text-slate-400 mb-3">{sheet.description}</p>
              <pre className="bg-slate-900 p-3 rounded-lg font-mono text-xs text-cyan-300 overflow-x-auto border border-slate-800">
                <code>{sheet.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CheatSheetModal;
