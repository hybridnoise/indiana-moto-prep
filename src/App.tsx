import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Flame,
  RotateCcw,
  Share,
  ShieldCheck,
  Sparkles,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { CATEGORIES, QUESTIONS, type CategoryId, type Question } from './data/questions';
import {
  buildAdaptiveQueue,
  buildExamQuestions,
  clearProgress,
  computeReadiness,
  getCategoryQuestions,
  loadProgress,
  recordAnswer,
  saveProgress,
  type ProgressMap,
} from './lib/mastery';
import { SceneVisual } from './components/SceneVisual';

type ViewMode =
  | { kind: 'home' }
  | {
      kind: 'session';
      title: string;
      isExam: boolean;
      queue: Question[];
      index: number;
      selected: number | null;
      examCorrect: number;
      missedInSession: Question[];
    }
  | {
      kind: 'summary';
      title: string;
      isExam: boolean;
      correct: number;
      total: number;
      missed: Question[];
    };

const LETTERS = ['A', 'B', 'C', 'D'];
const OFFICIAL_MANUAL_URL = 'https://www.in.gov/rsi/files/motorcycle-operators-manual.pdf';

function isIosSafari(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua);
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return isIos && !isStandalone;
}

export default function App() {
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [view, setView] = useState<ViewMode>({ kind: 'home' });
  const [showIosBanner, setShowIosBanner] = useState<boolean>(() => isIosSafari());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const readiness = useMemo(() => computeReadiness(progress, QUESTIONS), [progress]);

  const startSession = (title: string, queue: Question[], isExam: boolean) => {
    if (queue.length === 0) return;
    setView({
      kind: 'session',
      title,
      isExam,
      queue,
      index: 0,
      selected: null,
      examCorrect: 0,
      missedInSession: [],
    });
  };

  const handleSelectChoice = (choiceIdx: number) => {
    if (view.kind !== 'session' || view.selected !== null) return;
    const current = view.queue[view.index];
    const isCorrect = choiceIdx === current.answerIndex;

    setProgress((prev) => recordAnswer(prev, current.id, isCorrect));

    let nextQueue = view.queue;
    const nextMissed = isCorrect
      ? view.missedInSession
      : [...view.missedInSession.filter((q) => q.id !== current.id), current];

    // In adaptive study mode (not exam), re-queue missed questions 2 cards later
    if (!view.isExam && !isCorrect) {
      const insertAt = Math.min(view.index + 3, view.queue.length);
      nextQueue = [...view.queue.slice(0, insertAt), current, ...view.queue.slice(insertAt)];
    }

    setView({
      ...view,
      queue: nextQueue,
      selected: choiceIdx,
      examCorrect: view.examCorrect + (isCorrect ? 1 : 0),
      missedInSession: nextMissed,
    });
  };

  const handleNext = () => {
    if (view.kind !== 'session') return;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    const nextIdx = view.index + 1;
    if (nextIdx >= view.queue.length) {
      setView({
        kind: 'summary',
        title: view.title,
        isExam: view.isExam,
        correct: view.examCorrect,
        total: view.queue.length,
        missed: view.missedInSession,
      });
    } else {
      setView({
        ...view,
        index: nextIdx,
        selected: null,
      });
    }
  };

  const speakQuestion = (q: Question) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const text = `${q.question} ${q.choices
      .map((c, i) => `Option ${LETTERS[i]}: ${c}`)
      .join('. ')}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.02;
    window.speechSynthesis.speak(utter);
  };

  const handleReset = () => {
    if (window.confirm('Reset all study progress on this device?')) {
      clearProgress();
      setProgress({});
    }
  };

  // ======================== SESSION VIEW ========================
  if (view.kind === 'session') {
    const q = view.queue[view.index];
    const answered = view.selected !== null;
    const isCorrect = answered && view.selected === q.answerIndex;
    const pct = Math.round(((view.index + (answered ? 1 : 0)) / view.queue.length) * 100);

    return (
      <div className="app-shell">
        <div className="top-bar">
          <button
            className="btn btn-ghost"
            onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              setView({ kind: 'home' });
            }}
          >
            <ArrowLeft size={18} />
            Exit
          </button>
          <span className="pill gold">
            {view.title} • {view.index + 1}/{view.queue.length}
          </span>
          <button
            className="btn btn-ghost"
            onClick={() => speakQuestion(q)}
            aria-label="Read question aloud"
            title="Read aloud"
          >
            <Volume2 size={18} />
          </button>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="card">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
            {q.isOfficialCheck && (
              <span className="pill gold">
                <ShieldCheck size={12} /> Official Manual Check
              </span>
            )}
            {q.isIndianaNumber && (
              <span className="pill ready">
                <Zap size={12} /> Key Number / Law
              </span>
            )}
          </div>

          <h2 className="question-text">{q.question}</h2>

          {q.visual && <SceneVisual type={q.visual} />}

          <div className="choices">
            {q.choices.map((choice, idx) => {
              let cls = 'choice-btn';
              if (answered) {
                if (idx === q.answerIndex) cls += ' correct';
                else if (idx === view.selected) cls += ' wrong';
              }
              return (
                <button
                  key={idx}
                  className={cls}
                  disabled={answered}
                  onClick={() => handleSelectChoice(idx)}
                >
                  <span className="choice-letter">{LETTERS[idx]}</span>
                  <span>{choice}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="explain-box">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 800,
                  marginBottom: 6,
                  color: isCorrect ? 'var(--green)' : 'var(--red)',
                }}
              >
                {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                {isCorrect
                  ? 'Correct!'
                  : view.isExam
                    ? 'Incorrect'
                    : 'Incorrect — re-queued for review'}
              </div>
              <div>{q.explanation}</div>
              <div className="manual-ref">Source: {q.manualRef}</div>
            </div>
          )}
        </div>

        {answered && (
          <button className="btn btn-primary" onClick={handleNext}>
            {view.index + 1 >= view.queue.length ? 'See Results' : 'Next Question'}
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    );
  }

  // ======================== SUMMARY VIEW ========================
  if (view.kind === 'summary') {
    const scorePct = Math.round((view.correct / Math.max(1, view.total)) * 100);
    const passed = scorePct >= 80;

    return (
      <div className="app-shell">
        <div className="top-bar">
          <button className="btn btn-ghost" onClick={() => setView({ kind: 'home' })}>
            <ArrowLeft size={18} />
            Home
          </button>
          <span className="pill">{view.title}</span>
          <span />
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '24px 18px' }}>
          <div style={{ marginBottom: 10 }}>
            <Award size={48} color={passed ? '#10b981' : '#ff6b00'} />
          </div>
          <div className="readiness-pct" style={{ color: passed ? 'var(--green)' : 'var(--gold)' }}>
            {scorePct}%
          </div>
          <p style={{ margin: '8px 0 4px', fontSize: 18, fontWeight: 800 }}>
            {view.isExam
              ? passed
                ? 'PASSED, OUTLAW PREACHER! (BMV bar: 80%)'
                : 'Keep Grinding, Outlaw Preacher — BMV Needs 80%+'
              : 'Session Complete, Outlaw Preacher!'}
          </p>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>
            {view.correct} of {view.total} correct
          </p>
        </div>

        {view.missed.length > 0 && (
          <button
            className="btn btn-primary"
            onClick={() => startSession('Missed Review', view.missed, false)}
          >
            <Flame size={18} />
            Drill {view.missed.length} Missed Question{view.missed.length > 1 ? 's' : ''}
          </button>
        )}

        <button className="btn btn-secondary" onClick={() => setView({ kind: 'home' })}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  // ======================== HOME DASHBOARD ========================
  const officialAndNumbers = QUESTIONS.filter((q) => q.isOfficialCheck || q.isIndianaNumber);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">
          <div className="brand-badge">OP</div>
          <div>
            <h1 className="brand-title">The Outlaw Preacher</h1>
            <p className="brand-sub">Indiana BMV Motorcycle Prep • 21st Ed.</p>
          </div>
        </div>
        <button className="btn btn-ghost" onClick={handleReset} title="Reset progress">
          <RotateCcw size={16} />
        </button>
      </header>

      {showIosBanner && (
        <div className="install-banner">
          <div>
            <strong>Add to iPhone Home Screen:</strong> Tap{' '}
            <Share size={13} style={{ verticalAlign: 'middle' }} /> <strong>Share</strong> below,
            then <strong>Add to Home Screen</strong> to study offline anytime.
          </div>
          <button
            className="btn btn-ghost"
            style={{ padding: 2 }}
            onClick={() => setShowIosBanner(false)}
            aria-label="Dismiss install tip"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <section className="card">
        <div className="readiness-header">
          <div>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>
              BMV READINESS
            </div>
            <div className="readiness-pct">{readiness.percent}%</div>
          </div>
          <span className={`pill ${readiness.bmvReady ? 'ready' : 'gold'}`}>
            {readiness.bmvReady ? 'BMV Ready (90%+)' : 'Goal: 90%+ (Pass = 80%)'}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${readiness.percent}%` }} />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 10,
            fontSize: 12.5,
            color: 'var(--muted)',
          }}
        >
          <span>
            {readiness.mastered}/{readiness.total} mastered
          </span>
          <span>
            {readiness.missedCount > 0 ? `${readiness.missedCount} need review` : 'Zero weak spots'}
          </span>
        </div>
      </section>

      <section className="mode-grid">
        <button
          className="mode-card featured"
          onClick={() =>
            startSession('Smart Drill', buildAdaptiveQueue(progress, QUESTIONS).slice(0, 15), false)
          }
        >
          <div>
            <p className="mode-title">
              <Sparkles size={15} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              Smart Adaptive Drill (15 Qs)
            </p>
            <p className="mode-desc">
              Focuses on unseen &amp; missed questions. Mistakes auto-repeat until mastered.
            </p>
          </div>
          <ChevronRight size={20} color="#ff6b00" />
        </button>

        <button
          className="mode-card"
          onClick={() => startSession('BMV Practice Exam', buildExamQuestions(25), true)}
        >
          <div>
            <p className="mode-title">
              <Award size={15} style={{ verticalAlign: '-2px', marginRight: 6, color: '#10b981' }} />
              BMV Exam Simulator (25 Qs)
            </p>
            <p className="mode-desc">
              Realistic Indiana BMV knowledge exam. Score 80%+ (20/25) to pass.
            </p>
          </div>
          <ChevronRight size={20} color="#94a3b8" />
        </button>

        <button
          className="mode-card"
          onClick={() =>
            startSession(
              'Official & IN Numbers',
              buildAdaptiveQueue(progress, officialAndNumbers),
              false
            )
          }
        >
          <div>
            <p className="mode-title">
              <Zap size={15} style={{ verticalAlign: '-2px', marginRight: 6, color: '#ff6b00' }} />
              Official Checks &amp; IN Numbers ({officialAndNumbers.length} Qs)
            </p>
            <p className="mode-desc">
              Every official manual check question + Indiana permit, cc, BAC &amp; distance laws.
            </p>
          </div>
          <ChevronRight size={20} color="#94a3b8" />
        </button>
      </section>

      <section>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            fontWeight: 800,
            color: 'var(--muted)',
            marginBottom: 8,
            paddingLeft: 2,
          }}
        >
          <BookOpen size={14} /> STUDY BY MANUAL CHAPTER
        </div>
        <div className="chapter-list">
          {CATEGORIES.map((cat) => {
            const catQs = getCategoryQuestions(cat.id as CategoryId);
            const stats = computeReadiness(progress, catQs);
            return (
              <button
                key={cat.id}
                className="chapter-row"
                onClick={() =>
                  startSession(cat.shortName, buildAdaptiveQueue(progress, catQs), false)
                }
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{cat.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{cat.description}</div>
                </div>
                <span className={`pill ${stats.percent === 100 ? 'ready' : ''}`}>
                  {stats.mastered}/{stats.total}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="footer-link">
        100% grounded in the{' '}
        <a href={OFFICIAL_MANUAL_URL} target="_blank" rel="noreferrer">
          Official Indiana BMV Motorcycle Operator Manual (PDF)
        </a>
      </footer>
    </div>
  );
}
