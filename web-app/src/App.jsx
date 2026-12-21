import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { paths, coreStack, initialProjects } from './data/paths';
import { timelineStages } from './data/content';
import { useLanguage } from './context/language';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PathSelector from './components/PathSelector';
import ProgressDashboard from './components/ProgressDashboard';
import CoreStack from './components/CoreStack';
import ProjectTracker from './components/ProjectTracker';
import MasteryTimeline from './components/MasteryTimeline';
import AIHub from './components/AIHub';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import SearchFilter from './components/SearchFilter';
import ShareProgressModal from './components/ShareProgressModal';
import CheatSheetModal from './components/CheatSheetModal';
import AIMentorWidget from './components/AIMentorWidget';
import Achievements from './components/Achievements';
import PathQuizModal from './components/PathQuizModal';
import LessonModal from './components/LessonModal';
import CertificateModal from './components/CertificateModal';
import SupportModal from './components/SupportModal';
import Hero3DScene from './components/Hero3DScene';

function mergeTimelineState(saved) {
  return timelineStages.map((stage) => {
    const matchStage = saved?.find((item) => item.id === stage.id);
    if (!matchStage) return stage;
    const updatedTasks = stage.tasks.map((task) => {
      const matchTask = matchStage.tasks?.find((t) => t.id === task.id);
      return matchTask ? { ...task, completed: matchTask.completed } : task;
    });
    return { ...stage, tasks: updatedTasks };
  });
}

function App() {
  const { lang, t } = useLanguage();
  const [selectedPath, setSelectedPath] = useState(() => {
    return localStorage.getItem('ai_roadmap_2026_path') || 'beginner';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [activeLesson, setActiveLesson] = useState(null);

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('ai_roadmap_2026_projects');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return initialProjects.map((p) => {
          const match = parsed.find((item) => item.id === p.id);
          return match
            ? { ...p, completed: !!match.completed, proofUrl: typeof match.proofUrl === 'string' ? match.proofUrl : '' }
            : p;
        });
      } catch {
        return initialProjects;
      }
    }
    return initialProjects;
  });

  const [pathsState, setPathsState] = useState(() => {
    const saved = localStorage.getItem('ai_roadmap_2026_paths_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return paths.map((p) => {
          const matchPath = parsed.find((item) => item.id === p.id);
          if (matchPath) {
            const updatedSteps = p.steps.map((s) => {
              const matchStep = matchPath.steps.find((step) => step.id === s.id);
              return matchStep ? { ...s, completed: matchStep.completed } : s;
            });
            const completedCount = updatedSteps.filter((s) => s.completed).length;
            const progress = Math.round((completedCount / updatedSteps.length) * 100);
            return { ...p, steps: updatedSteps, progress };
          }
          return p;
        });
      } catch {
        return paths;
      }
    }
    return paths;
  });

  const [timelineState, setTimelineState] = useState(() => {
    const saved = localStorage.getItem('ai_roadmap_2026_timeline_state');
    if (saved) {
      try {
        return mergeTimelineState(JSON.parse(saved));
      } catch {
        return timelineStages;
      }
    }
    return timelineStages;
  });

  useEffect(() => {
    localStorage.setItem('ai_roadmap_2026_path', selectedPath);
  }, [selectedPath]);

  useEffect(() => {
    localStorage.setItem('ai_roadmap_2026_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('ai_roadmap_2026_paths_state', JSON.stringify(pathsState));
  }, [pathsState]);

  useEffect(() => {
    localStorage.setItem('ai_roadmap_2026_timeline_state', JSON.stringify(timelineState));
  }, [timelineState]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveLesson(null);
        setIsCheatSheetOpen(false);
        setIsShareOpen(false);
        setIsQuizOpen(false);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleProject = (id) => {
    setProjects((prev) => prev.map((p) =>
      p.id === id ? { ...p, completed: !p.completed } : p
    ));
  };

  const handleSaveProjectProof = (id, proofUrl) => {
    const trimmed = proofUrl.trim();
    setProjects((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      return {
        ...p,
        proofUrl: trimmed,
        completed: trimmed ? true : p.completed,
      };
    }));
  };

  const handleToggleStep = (pathId, stepId) => {
    setPathsState((prev) => prev.map((p) => {
      if (p.id === pathId) {
        const updatedSteps = p.steps.map((s) =>
          s.id === stepId ? { ...s, completed: !s.completed } : s
        );
        const completedCount = updatedSteps.filter((s) => s.completed).length;
        const progress = Math.round((completedCount / updatedSteps.length) * 100);
        return { ...p, steps: updatedSteps, progress };
      }
      return p;
    }));
  };

  const handleToggleTimelineTask = (stageId, taskId) => {
    setTimelineState((prev) => prev.map((stage) => {
      if (stage.id !== stageId) return stage;
      const updatedTasks = stage.tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      );
      return { ...stage, tasks: updatedTasks };
    }));
  };

  const handleResetProgress = () => {
    setProjects(initialProjects);
    setPathsState(paths);
    setTimelineState(timelineStages);
    localStorage.removeItem('ai_roadmap_2026_projects');
    localStorage.removeItem('ai_roadmap_2026_paths_state');
    localStorage.removeItem('ai_roadmap_2026_timeline_state');
    localStorage.removeItem('ai_roadmap_2026_lesson_checks');
  };

  const handleImportProgress = (importedData) => {
    if (Array.isArray(importedData.projects)) {
      setProjects(initialProjects.map((p) => {
        const match = importedData.projects.find((item) => item.id === p.id);
        return match
          ? { ...p, completed: !!match.completed, proofUrl: typeof match.proofUrl === 'string' ? match.proofUrl : '' }
          : p;
      }));
    }
    if (Array.isArray(importedData.pathsState)) {
      setPathsState(paths.map((p) => {
        const matchPath = importedData.pathsState.find((item) => item.id === p.id);
        if (matchPath) {
          const updatedSteps = p.steps.map((s) => {
            const matchStep = matchPath.steps?.find((step) => step.id === s.id);
            return matchStep ? { ...s, completed: !!matchStep.completed } : s;
          });
          const completedCount = updatedSteps.filter((s) => s.completed).length;
          const progress = Math.round((completedCount / updatedSteps.length) * 100);
          return { ...p, steps: updatedSteps, progress };
        }
        return p;
      }));
    }
    if (Array.isArray(importedData.timelineState)) {
      setTimelineState(mergeTimelineState(importedData.timelineState));
    }
    if (importedData.selectedPath) {
      setSelectedPath(importedData.selectedPath);
    }
  };

  const totalSteps = pathsState.reduce((acc, p) => acc + p.steps.length, 0);
  const completedSteps = pathsState.reduce((acc, p) => acc + p.steps.filter((s) => s.completed).length, 0);
  const totalTimelineTasks = timelineState.reduce((acc, s) => acc + s.tasks.length, 0);
  const completedTimelineTasks = timelineState.reduce((acc, s) => acc + s.tasks.filter((t) => t.completed).length, 0);
  const completedProjects = projects.filter((p) => p.completed).length;
  const totalXp = projects.reduce((acc, p) => acc + (p.xp || 0), 0);
  const earnedXp = projects.reduce((acc, p) => acc + (p.completed ? (p.xp || 0) : 0), 0);
  const totalItems = totalSteps + totalTimelineTasks + projects.length;
  const completedItems = completedSteps + completedTimelineTasks + completedProjects;
  const globalProgress = Math.round((completedItems / totalItems) * 100);

  const flatLessons = pathsState.flatMap((p) =>
    p.steps
      .filter((s) => s.lesson)
      .map((s) => ({
        step: s,
        pathId: p.id,
        trackLevel: p.level,
        trackTitle: p.title,
      }))
  );
  const nextRecommendedIdx = flatLessons.findIndex((item) => !item.step.completed);
  const nextRecommended = nextRecommendedIdx >= 0 ? flatLessons[nextRecommendedIdx] : null;
  const activeLessonIdx = activeLesson
    ? flatLessons.findIndex((item) => item.step.id === activeLesson.step.id)
    : -1;
  const activeLessonMeta = activeLessonIdx >= 0 ? flatLessons[activeLessonIdx] : null;

  const openLessonAtIndex = (idx) => {
    const target = flatLessons[idx];
    if (!target) return;
    setSelectedPath(target.pathId);
    setActiveLesson({ step: target.step, pathId: target.pathId });
  };

  const handleStartOrContinue = () => {
    if (flatLessons.length === 0) return;
    openLessonAtIndex(nextRecommendedIdx >= 0 ? nextRecommendedIdx : 0);
  };

  const pathProgresses = {
    beginner: pathsState.find(p => p.id === 'beginner')?.progress || 0,
    developer: pathsState.find(p => p.id === 'developer')?.progress || 0,
    money: pathsState.find(p => p.id === 'money')?.progress || 0,
  };

  // Unified Search Filtering
  const query = searchQuery.toLowerCase().trim();

  const filteredPaths = query === ''
    ? pathsState
    : pathsState
        .map((path) => {
          const matchesTitle = path.title.en.toLowerCase().includes(query) || path.title.ru.toLowerCase().includes(query);
          const filteredSteps = path.steps.filter(
            (step) => step.label.en.toLowerCase().includes(query) || step.label.ru.toLowerCase().includes(query)
          );
          if (matchesTitle) return path;
          if (filteredSteps.length > 0) return { ...path, steps: filteredSteps };
          return null;
        })
        .filter(Boolean);

  const filteredProjects = query === ''
    ? projects
    : projects.filter((p) =>
        p.title.en.toLowerCase().includes(query) ||
        p.title.ru.toLowerCase().includes(query) ||
        p.description.en.toLowerCase().includes(query) ||
        p.description.ru.toLowerCase().includes(query)
      );

  const filteredStack = query === ''
    ? coreStack
    : coreStack
        .map((cat) => {
          const matchesCat = cat.category.en.toLowerCase().includes(query) || cat.category.ru.toLowerCase().includes(query);
          const matchedTools = cat.tools.filter((t) => t.toLowerCase().includes(query));
          if (matchesCat) return cat;
          if (matchedTools.length > 0) return { ...cat, tools: matchedTools };
          return null;
        })
        .filter(Boolean);

  return (
    <div className="mesh-gradient min-h-screen">
      <Header
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
      />
      <Sidebar />

      <div className="lg:pl-64">
        <main className="w-full max-w-[1440px] mx-auto pt-24 sm:pt-28 px-4 sm:px-8 xl:px-12 pb-24">
        <section className="mb-section-gap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span>
                  {lang === 'ru'
                    ? `3 трека · ${totalSteps} уроков · ${projects.length} практических проектов`
                    : `3 Tracks · ${totalSteps} Lessons · ${projects.length} Hands-on Projects`}
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-50 mb-4 leading-[1.08] font-space-grotesk"
              >
                {t('forgeYour')}{' '}
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  {t('intelligence')}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="text-base sm:text-lg text-slate-300/90 max-w-xl mb-6 leading-relaxed"
              >
                {t('heroSubtitle')}
              </motion.p>

              <div className="flex flex-wrap items-center gap-3 mb-5">
                <button
                  type="button"
                  onClick={handleStartOrContinue}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm shadow-lg shadow-primary/25 hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">
                    {completedSteps === 0 ? 'play_arrow' : nextRecommended ? 'resume' : 'verified'}
                  </span>
                  <span>
                    {completedSteps === 0
                      ? (lang === 'ru' ? `Начать курс (0/${flatLessons.length})` : `Start Course (0/${flatLessons.length})`)
                      : nextRecommended
                        ? (lang === 'ru'
                            ? `Продолжить: урок ${nextRecommendedIdx + 1}/${flatLessons.length}`
                            : `Continue: Lesson ${nextRecommendedIdx + 1}/${flatLessons.length}`)
                        : (lang === 'ru'
                            ? `Курс пройден (${flatLessons.length}/${flatLessons.length})`
                            : `Course Complete (${flatLessons.length}/${flatLessons.length})`)}
                  </span>
                </button>
                {nextRecommended && (
                  <span className="text-xs text-slate-400 font-mono truncate max-w-xs">
                    {lang === 'ru' ? 'Далее:' : 'Next:'} {nextRecommended.step.label[lang] || nextRecommended.step.label.en}
                  </span>
                )}
              </div>

              <div className="max-w-md">
                <SearchFilter
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  inputRef={searchInputRef}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <Hero3DScene />
            </div>
          </div>

          {filteredPaths.length > 0 ? (
            <PathSelector
              paths={filteredPaths}
              selectedPath={selectedPath}
              onSelect={setSelectedPath}
              onToggleStep={handleToggleStep}
              onOpenLesson={(step, pathId) => {
                setSelectedPath(pathId);
                setActiveLesson({ step, pathId });
              }}
              nextStepId={nextRecommended?.step?.id}
            />
          ) : (
            <div className="glass-panel p-8 text-center text-slate-400 font-space-grotesk text-sm my-4">
              <span className="material-symbols-outlined text-3xl mb-2 text-slate-500 block">search_off</span>
              {lang === 'ru'
                ? `Ничего не найдено по запросу "${searchQuery}"`
                : `No results found for "${searchQuery}"`}
            </div>
          )}
        </section>

        <ProgressDashboard
          progress={globalProgress}
          earnedXp={earnedXp}
          totalXp={totalXp}
          onExport={() => setIsShareOpen(true)}
        />

        <Achievements globalProgress={globalProgress} completedProjectsCount={completedProjects} />

        <CoreStack stack={filteredStack} />

        <ProjectTracker
          projects={filteredProjects}
          onToggle={handleToggleProject}
          onSaveProof={handleSaveProjectProof}
        />

        <MasteryTimeline
          stages={timelineState}
          onToggleTask={handleToggleTimelineTask}
        />

        <AIHub />

        <FAQ />

        <FinalCTA
          onStartCourse={handleStartOrContinue}
          onOpenCertificate={() => setIsCertificateOpen(true)}
          completedSteps={completedSteps}
          totalLessons={flatLessons.length}
          nextLessonTitle={
            nextRecommended
              ? (nextRecommended.step.label[lang] || nextRecommended.step.label.en)
              : undefined
          }
        />
        </main>
      </div>

      <Footer onOpenSupport={() => setIsSupportOpen(true)} />

      <AIMentorWidget />

      <ShareProgressModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        overallProgress={globalProgress}
        pathProgresses={pathProgresses}
        onResetProgress={handleResetProgress}
        onImportProgress={handleImportProgress}
      />

      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />

      <PathQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSelectPath={setSelectedPath}
      />

      <LessonModal
        key={activeLesson?.step?.id || 'none'}
        isOpen={!!activeLesson}
        onClose={() => setActiveLesson(null)}
        step={activeLesson?.step}
        pathId={activeLesson?.pathId}
        lessonIndex={activeLessonIdx >= 0 ? activeLessonIdx : undefined}
        totalLessons={flatLessons.length}
        trackLabel={
          activeLessonMeta
            ? `${activeLessonMeta.trackLevel[lang] || activeLessonMeta.trackLevel.en} · ${activeLessonMeta.trackTitle[lang] || activeLessonMeta.trackTitle.en}`
            : undefined
        }
        onPrev={activeLessonIdx > 0 ? () => openLessonAtIndex(activeLessonIdx - 1) : null}
        onNext={
          activeLessonIdx >= 0 && activeLessonIdx < flatLessons.length - 1
            ? () => openLessonAtIndex(activeLessonIdx + 1)
            : null
        }
        onOpenCertificate={
          completedSteps >= flatLessons.length ? () => setIsCertificateOpen(true) : undefined
        }
        onToggleStep={(pathId, stepId) => {
          const wasCompleted = !!activeLesson?.step?.completed;
          handleToggleStep(pathId, stepId);
          if (!wasCompleted && completedSteps + 1 >= flatLessons.length) {
            setActiveLesson(null);
            setIsCertificateOpen(true);
            return;
          }
          setActiveLesson((prev) => prev ? {
            ...prev,
            step: { ...prev.step, completed: !prev.step.completed }
          } : null);
        }}
      />

      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        onOpenSupport={() => setIsSupportOpen(true)}
        completedSteps={completedSteps}
        totalLessons={flatLessons.length}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      <div className="fixed top-1/4 -right-64 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-1/4 -left-64 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
    </div>
  );
}

export default App;