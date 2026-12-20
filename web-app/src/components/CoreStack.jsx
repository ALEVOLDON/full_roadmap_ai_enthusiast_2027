import { motion } from 'framer-motion';
import { BrainCircuit, TerminalSquare, Zap, Plug, Server, Palette, Wrench } from 'lucide-react';
import { useLanguage } from '../context/language';
import TiltCard from './TiltCard';

const CoreStack = ({ stack }) => {
  const { lang, t } = useLanguage();

  const renderIcon = (categoryEn) => {
    const cls = 'w-5 h-5';
    switch (categoryEn) {
      case 'Frontier Reasoning': return <BrainCircuit className={`${cls} text-primary`} />;
      case 'Autonomous CLI Agents': return <TerminalSquare className={`${cls} text-blue-400`} />;
      case 'Fast & High-Throughput': return <Zap className={`${cls} text-amber-400`} />;
      case 'Orchestration & MCP': return <Plug className={`${cls} text-purple-400`} />;
      case 'Backend & Data': return <Server className={`${cls} text-secondary`} />;
      case 'Frontend & UI': return <Palette className={`${cls} text-tertiary`} />;
      default: return <Wrench className={`${cls} text-slate-300`} />;
    }
  };

  const getIconWrapClass = (categoryEn) => {
    switch (categoryEn) {
      case 'Frontier Reasoning': return 'bg-primary/15 border-primary/30';
      case 'Autonomous CLI Agents': return 'bg-blue-500/15 border-blue-500/30';
      case 'Fast & High-Throughput': return 'bg-amber-500/15 border-amber-500/30';
      case 'Orchestration & MCP': return 'bg-purple-500/15 border-purple-500/30';
      case 'Backend & Data': return 'bg-secondary/15 border-secondary/30';
      case 'Frontend & UI': return 'bg-tertiary/15 border-tertiary/30';
      default: return 'bg-white/5 border-white/10';
    }
  };

  const getBorderClass = (categoryEn) => {
    if (categoryEn === 'Frontier Reasoning') return 'glow-border-purple';
    if (categoryEn === 'Autonomous CLI Agents') return 'glow-border-blue';
    if (categoryEn === 'Fast & High-Throughput') return 'glow-border-amber';
    if (categoryEn === 'Backend & Data') return 'glow-border-cyan';
    if (categoryEn === 'Frontend & UI') return 'glow-border-emerald';
    return '';
  };

  const getBadgeClass = (categoryEn) => {
    if (categoryEn === 'Frontier Reasoning') return 'bg-primary/10 border-primary/30 text-primary';
    if (categoryEn === 'Autonomous CLI Agents') return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
    if (categoryEn === 'Fast & High-Throughput') return 'bg-amber-500/10 border-amber-500/30 text-amber-400';
    if (categoryEn === 'Orchestration & MCP') return 'bg-purple-500/10 border-purple-500/30 text-purple-400';
    if (categoryEn === 'Backend & Data') return 'bg-secondary/10 border-secondary/30 text-secondary';
    if (categoryEn === 'Frontend & UI') return 'bg-tertiary/10 border-tertiary/30 text-tertiary';
    return 'bg-surface-container-high border-outline-variant text-on-surface-variant';
  };

  return (
    <section id="stack" className="mb-section-gap">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block font-inter">Tooling</span>
          <h2 className="text-3xl lg:text-4xl font-bold">{t('coreStackTitle')}</h2>
        </div>
        <div className="text-on-surface-variant font-body-md border-b border-outline-variant hidden sm:block">
          {lang === 'ru' ? '2027 Edition · Декабрь 2026' : '2027 Edition · Dec 2026'}
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stack.map((item, index) => {
          const catEn = item.category.en;
          const catName = item.category[lang] || item.category;

          return (
            <motion.div
              key={catEn}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <TiltCard maxTilt={5} className={`glass-panel p-6 h-full ${getBorderClass(catEn)}`}>
                <div className="flex items-center gap-3 mb-6">
                  <span className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${getIconWrapClass(catEn)}`}>
                    {renderIcon(catEn)}
                  </span>
                  <h4 className="text-xl font-bold text-on-surface">{catName}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className={`font-mono text-xs px-3 py-1.5 rounded-lg border ${getBadgeClass(catEn)} transition-all hover:scale-105`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default CoreStack;
