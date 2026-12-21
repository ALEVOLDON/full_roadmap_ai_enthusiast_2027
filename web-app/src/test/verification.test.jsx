import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider } from '../context/LanguageContext';
import { paths, initialProjects } from '../data/content';
import PathSelector from '../components/PathSelector';
import LessonModal from '../components/LessonModal';
import ProjectTracker from '../components/ProjectTracker';
import CertificateModal from '../components/CertificateModal';
import SupportModal from '../components/SupportModal';

function renderWithLang(ui, lang = 'en') {
  localStorage.setItem('ai_roadmap_lang', lang);
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe('Curriculum quiz & checklist data integrity', () => {
  it('defines 3 tracks with 15 lessons, each having bilingual checklists and valid quizzes', () => {
    expect(paths).toHaveLength(3);
    const allSteps = paths.flatMap((p) => p.steps);
    expect(allSteps).toHaveLength(15);

    for (const step of allSteps) {
      expect(step.lesson).toBeDefined();
      expect(step.lesson.checklist.length).toBeGreaterThanOrEqual(2);
      expect(step.lesson.hints.length).toBeGreaterThanOrEqual(2);
      for (const h of step.lesson.hints) {
        expect(h.en).toBeTruthy();
        expect(h.ru).toBeTruthy();
      }
      expect(step.lesson.quiz.length).toBeGreaterThanOrEqual(2);

      for (const q of step.lesson.quiz) {
        expect(q.question.en).toBeTruthy();
        expect(q.question.ru).toBeTruthy();
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.hint.en).toBeTruthy();
        expect(q.hint.ru).toBeTruthy();
        expect(q.explanation.en).toBeTruthy();
        expect(q.explanation.ru).toBeTruthy();
      }
    }
  });
});

describe('PathSelector', () => {
  it('opens the lesson modal instead of blindly toggling completion when clicking a lesson step', () => {
    const onToggleStep = vi.fn();
    const onOpenLesson = vi.fn();
    const onSelect = vi.fn();

    renderWithLang(
      <PathSelector
        paths={paths}
        selectedPath="beginner"
        onSelect={onSelect}
        onToggleStep={onToggleStep}
        onOpenLesson={onOpenLesson}
      />,
      'en'
    );

    const firstStepLabel = screen.getByText('LLM Basics: Tokens & Context');
    fireEvent.click(firstStepLabel);

    expect(onOpenLesson).toHaveBeenCalledTimes(1);
    expect(onOpenLesson).toHaveBeenCalledWith(paths[0].steps[0], 'beginner');
    expect(onToggleStep).not.toHaveBeenCalled();
  });

  it('shows Review badge for completed lesson steps', () => {
    const completedPaths = paths.map((p, idx) =>
      idx === 0
        ? {
            ...p,
            steps: p.steps.map((s, sIdx) => (sIdx === 0 ? { ...s, completed: true } : s)),
          }
        : p
    );

    renderWithLang(
      <PathSelector
        paths={completedPaths}
        selectedPath="beginner"
        onSelect={vi.fn()}
        onToggleStep={vi.fn()}
        onOpenLesson={vi.fn()}
      />,
      'en'
    );

    expect(screen.getByText('Review')).toBeInTheDocument();
  });

  it('highlights the next recommended lesson with a Next badge', () => {
    renderWithLang(
      <PathSelector
        paths={paths}
        selectedPath="beginner"
        onSelect={vi.fn()}
        onToggleStep={vi.fn()}
        onOpenLesson={vi.fn()}
        nextStepId="b1"
      />,
      'en'
    );

    expect(screen.getByText('Next')).toBeInTheDocument();
  });
});

describe('LessonModal verification gate', () => {
  const firstStep = paths[0].steps[0];

  it('keeps completion disabled until both checklist and quiz are passed, and persists progress', () => {
    const onToggleStep = vi.fn();

    renderWithLang(
      <LessonModal
        isOpen={true}
        onClose={vi.fn()}
        step={firstStep}
        pathId="beginner"
        onToggleStep={onToggleStep}
      />,
      'en'
    );

    const submitBtn = screen.getByRole('button', { name: /Pass Verification/i });
    expect(submitBtn).toBeDisabled();

    // Check all self-checklist items — button must still stay disabled while quiz is unsolved
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(firstStep.lesson.checklist.length);
    for (const box of checkboxes) {
      fireEvent.click(box);
    }
    expect(submitBtn).toBeDisabled();

    // Click a wrong option on Question 1 — targeted hint should appear and button stay disabled
    const q1 = firstStep.lesson.quiz[0];
    const wrongIdx = q1.correctIndex === 0 ? 1 : 0;
    fireEvent.click(screen.getByRole('button', { name: q1.options[wrongIdx].en }));
    expect(screen.getByText(/Not quite/i)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(q1.hint.en.slice(0, 20)))).toBeInTheDocument();
    expect(submitBtn).toBeDisabled();

    // Select correct answers for all quiz questions
    for (const q of firstStep.lesson.quiz) {
      fireEvent.click(screen.getByRole('button', { name: q.options[q.correctIndex].en }));
      expect(screen.getByText(q.explanation.en)).toBeInTheDocument();
    }

    // Completion button is now unlocked
    const verifyBtn = screen.getByRole('button', { name: /Verify & Complete/i });
    expect(verifyBtn).toBeEnabled();

    fireEvent.click(verifyBtn);
    expect(onToggleStep).toHaveBeenCalledWith('beginner', firstStep.id);

    // Verification state persisted in localStorage
    const saved = JSON.parse(localStorage.getItem('ai_roadmap_2026_lesson_checks'));
    expect(saved[firstStep.id].checked).toHaveLength(firstStep.lesson.checklist.length);
    expect(saved[firstStep.id].answers[0]).toBe(q1.correctIndex);
  });

  it('reveals exercise hints progressively without blocking completion', () => {
    renderWithLang(
      <LessonModal
        isOpen={true}
        onClose={vi.fn()}
        step={firstStep}
        pathId="beginner"
        onToggleStep={vi.fn()}
      />,
      'en'
    );

    expect(screen.queryByText(/Hint 1:/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Show Hint/i }));
    expect(screen.getByText(/Hint 1:/i)).toBeInTheDocument();
    expect(screen.queryByText(/Hint 2:/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next Hint/i }));
    expect(screen.getByText(/Hint 2:/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Hide Hints/i }));
    expect(screen.queryByText(/Hint 1:/i)).not.toBeInTheDocument();
  });

  it('renders step-by-step course progress and Prev/Next navigation', () => {
    const onPrev = vi.fn();
    const onNext = vi.fn();

    renderWithLang(
      <LessonModal
        isOpen={true}
        onClose={vi.fn()}
        step={{ ...firstStep, completed: true }}
        pathId="beginner"
        onToggleStep={vi.fn()}
        lessonIndex={1}
        totalLessons={15}
        trackLabel="Level 01 · Beginner"
        onPrev={onPrev}
        onNext={onNext}
      />,
      'en'
    );

    expect(screen.getByText(/Lesson 2 of 15 · Level 01 · Beginner/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Prev/i }));
    expect(onPrev).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: /Next Lesson/i }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

describe('ProjectTracker Proof URL', () => {
  it('validates proof URL format and saves valid GitHub URLs', () => {
    const onSaveProof = vi.fn();

    renderWithLang(
      <ProjectTracker
        projects={[initialProjects[0]]}
        onToggle={vi.fn()}
        onSaveProof={onSaveProof}
      />,
      'en'
    );

    fireEvent.click(screen.getByRole('button', { name: /Attach Proof URL/i }));

    const input = screen.getByPlaceholderText('https://github.com/username/my-ai-project');
    fireEvent.change(input, { target: { value: 'not-a-url' } });
    fireEvent.submit(input.closest('form'));

    expect(screen.getByText(/URL must start with https:\/\/ or http:\/\//i)).toBeInTheDocument();
    expect(onSaveProof).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: 'https://github.com/user/content-factory' } });
    fireEvent.submit(input.closest('form'));

    expect(onSaveProof).toHaveBeenCalledWith(initialProjects[0].id, 'https://github.com/user/content-factory');
  });

  it('renders Verified Build badge link when proofUrl is present', () => {
    const verifiedProject = {
      ...initialProjects[0],
      completed: true,
      proofUrl: 'https://github.com/user/content-factory',
    };

    renderWithLang(
      <ProjectTracker
        projects={[verifiedProject]}
        onToggle={vi.fn()}
        onSaveProof={vi.fn()}
      />,
      'en'
    );

    const link = screen.getByRole('link', { name: /Verified Build/i });
    expect(link).toHaveAttribute('href', 'https://github.com/user/content-factory');
  });
});

describe('CertificateModal', () => {
  it('keeps download disabled until all lessons are completed and a name is entered', () => {
    renderWithLang(
      <CertificateModal
        isOpen={true}
        onClose={vi.fn()}
        completedSteps={3}
        totalLessons={15}
      />,
      'en'
    );

    const downloadBtn = screen.getByRole('button', { name: /Download PNG/i });
    expect(downloadBtn).toBeDisabled();
    expect(screen.getByText(/12 left/i)).toBeInTheDocument();
  });

  it('enables download and includes course link in social share buttons when completed', () => {
    renderWithLang(
      <CertificateModal
        isOpen={true}
        onClose={vi.fn()}
        completedSteps={15}
        totalLessons={15}
      />,
      'en'
    );

    const input = screen.getByLabelText(/Full Name for Certificate/i);
    fireEvent.change(input, { target: { value: 'Alex Johnson' } });

    const downloadBtn = screen.getByRole('button', { name: /Download PNG/i });
    expect(downloadBtn).toBeEnabled();
    expect(localStorage.getItem('ai_roadmap_2026_cert_name')).toBe('Alex Johnson');

    const telegramLink = screen.getByRole('link', { name: /Telegram/i });
    expect(telegramLink.getAttribute('href')).toContain('alevoldon.github.io%2Ffull_roadmap_ai_enthusiast_2027');
  });
});

describe('SupportModal', () => {
  it('renders GitHub Star link cleanly when optional payment URLs are not configured', () => {
    renderWithLang(<SupportModal isOpen={true} onClose={vi.fn()} />, 'en');

    const starLink = screen.getByRole('link', { name: /Star on GitHub/i });
    expect(starLink).toHaveAttribute('href', 'https://github.com/ALEVOLDON/full_roadmap_ai_enthusiast_2027');
    expect(screen.getByText(/not configured yet/i)).toBeInTheDocument();
  });
});
