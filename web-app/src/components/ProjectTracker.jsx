import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Mic, Link2, ShieldCheck, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/language';
import TiltCard from './TiltCard';

const ProjectTracker = ({ projects, onToggle, onSaveProof }) => {
  const { lang, t } = useLanguage();
  const [copiedId, setCopiedId] = useState(null);
  const [editingProofId, setEditingProofId] = useState(null);
  const [proofDraft, setProofDraft] = useState('');
  const [proofError, setProofError] = useState('');

  const handleCopyCmd = (project) => {
    if (!project.demoCmd) return;
    navigator.clipboard.writeText(project.demoCmd);
    setCopiedId(project.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleOpenProofEditor = (project) => {
    if (editingProofId === project.id) {
      setEditingProofId(null);
      setProofError('');
      return;
    }
    setEditingProofId(project.id);
    setProofDraft(project.proofUrl || '');
    setProofError('');
  };

  const handleSubmitProof = (e, projectId) => {
    e.preventDefault();
    const trimmed = proofDraft.trim();
    if (trimmed && !/^https?:\/\/.+/i.test(trimmed)) {
      setProofError(
        lang === 'ru'
          ? 'Ссылка должна начинаться с https:// или http://'
          : 'URL must start with https:// or http://'
      );
      return;
    }
    onSaveProof?.(projectId, trimmed);
    setEditingProofId(null);
    setProofError('');
  };

  const getBorderColor = (index) => {
    if (index === 0) return 'border-l-primary/60';
    if (index === 1) return 'border-l-secondary/60';
    return 'border-l-tertiary/60';
  };

  const getBadgeColor = (index) => {
    if (index === 0) return 'bg-primary/10 text-primary border-primary/40';
    if (index === 1) return 'bg-secondary/10 text-secondary border-secondary/40';
    return 'bg-tertiary/10 text-tertiary border-tertiary/40';
  };

  const getCheckColor = (index) => {
    if (index === 0) return 'bg-primary shadow-[0_0_10px_rgba(168,85,247,0.5)]';
    if (index === 1) return 'bg-secondary shadow-[0_0_10px_rgba(76,215,246,0.5)]';
    return 'bg-tertiary shadow-[0_0_10px_rgba(78,222,163,0.5)]';
  };

  return (
    <section id="projects" className="mb-section-gap scroll-mt-24">
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-tertiary mb-2 block font-inter">{t('missionControl')}</span>
        <h2 className="text-3xl lg:text-4xl font-bold">{t('proofOfBuild')}</h2>
      </div>
      
      <div className="space-y-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.06 }}
          >
            <TiltCard
              maxTilt={2.5}
              className={`glass-panel p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 ${getBorderColor(index)}`}
            >
            <div className="flex items-start sm:items-center gap-3 sm:gap-6 min-w-0 flex-1">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded flex items-center justify-center font-bold font-space-grotesk ${getBadgeColor(index)} border`}>
                0{index + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  {project.badge === 'flagship' && (
                    <span className="w-6 h-6 rounded-md bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                      <Crown className="w-3.5 h-3.5" />
                    </span>
                  )}
                  {project.badge === 'bonus' && (
                    <span className="w-6 h-6 rounded-md bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary shrink-0">
                      <Mic className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <h4 className="font-bold text-on-surface text-lg">{project.title[lang] || project.title}</h4>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-secondary flex items-center p-1 transition-colors"
                      title={t('studyProjectMaterial')}
                    >
                      <span className="material-symbols-outlined text-xs" data-icon="open_in_new">open_in_new</span>
                    </a>
                  )}
                </div>
                <p className="text-sm text-on-surface-variant font-body-md">{project.description[lang] || project.description}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {project.demoCmd && (
                    <button
                      type="button"
                      onClick={() => handleCopyCmd(project)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 hover:border-secondary/50 text-[11px] font-mono text-cyan-300/90 hover:text-cyan-200 transition-colors cursor-pointer max-w-full overflow-hidden"
                      title={lang === 'ru' ? 'Скопировать команду запуска демо' : 'Copy demo CLI command'}
                    >
                      <span className="material-symbols-outlined text-[13px] shrink-0">
                        {copiedId === project.id ? 'check' : 'terminal'}
                      </span>
                      <span className="truncate min-w-0">
                        {copiedId === project.id ? t('copied') : project.demoCmd}
                      </span>
                    </button>
                  )}

                  {project.proofUrl ? (
                    <div className="inline-flex items-center gap-1.5">
                      <a
                        href={project.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                        title={project.proofUrl}
                      >
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{lang === 'ru' ? 'Подтверждено' : 'Verified Build'}</span>
                        <ExternalLink className="w-3 h-3 opacity-75 shrink-0" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleOpenProofEditor(project)}
                        className="text-[11px] text-slate-400 hover:text-white px-1.5 py-1 transition-colors cursor-pointer"
                      >
                        {lang === 'ru' ? 'Изменить' : 'Edit'}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenProofEditor(project)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-tertiary/15 border border-white/10 hover:border-tertiary/40 text-[11px] text-slate-300 hover:text-tertiary transition-colors cursor-pointer"
                    >
                      <Link2 className="w-3 h-3 shrink-0" />
                      <span>{lang === 'ru' ? 'Прикрепить репо / демо' : 'Attach Proof URL'}</span>
                    </button>
                  )}
                </div>

                {editingProofId === project.id && (
                  <form
                    onSubmit={(e) => handleSubmitProof(e, project.id)}
                    className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 max-w-xl"
                  >
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        value={proofDraft}
                        onChange={(e) => {
                          setProofDraft(e.target.value);
                          if (proofError) setProofError('');
                        }}
                        placeholder="https://github.com/username/my-ai-project"
                        className="flex-1 bg-slate-900 border border-slate-700 focus:border-tertiary rounded-lg px-3 py-1.5 text-xs text-white placeholder:text-slate-500 outline-none font-mono"
                      />
                      <div className="flex items-center gap-1.5">
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-tertiary/20 hover:bg-tertiary/30 border border-tertiary/40 text-tertiary text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {lang === 'ru' ? 'Сохранить' : 'Save'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProofId(null);
                            setProofError('');
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors cursor-pointer"
                        >
                          {lang === 'ru' ? 'Отмена' : 'Cancel'}
                        </button>
                      </div>
                    </div>
                    {proofError && (
                      <p className="text-[11px] text-rose-400">{proofError}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
            
            <div className="flex items-center justify-end gap-4 shrink-0">
              <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${getBadgeColor(index)}`}>
                {project.xp} {t('xp')}
              </span>
              <button
                onClick={() => onToggle(project.id)}
                aria-label={`Toggle completion of project ${project.id}`}
                aria-pressed={project.completed}
                className={`w-8 h-8 rounded border-2 transition-all flex items-center justify-center cursor-pointer ${
                  project.completed 
                    ? getCheckColor(index) + ' border-transparent' 
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {project.completed && (
                  <span className="material-symbols-outlined text-on-background font-bold text-sm" data-icon="check">check</span>
                )}
              </button>
            </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectTracker;
