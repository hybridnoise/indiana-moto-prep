import { QUESTIONS, type CategoryId, type Question } from '../data/questions';

export interface QuestionProgress {
  correct: number;
  wrong: number;
  streak: number;
  lastSeen: number;
  dueAt: number;
}

export type ProgressMap = Record<string, QuestionProgress>;

const STORAGE_KEY = 'in_moto_prep_progress_v1';

export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function recordAnswer(
  progress: ProgressMap,
  questionId: string,
  isCorrect: boolean,
  now: number = Date.now()
): ProgressMap {
  const prev = progress[questionId] ?? {
    correct: 0,
    wrong: 0,
    streak: 0,
    lastSeen: 0,
    dueAt: 0,
  };

  const nextStreak = isCorrect ? prev.streak + 1 : 0;
  // Adaptive interval: wrong -> 1 min; streak 1 -> 10 min; streak 2 -> 12 hr; streak 3+ -> 3 days
  const delayMs = !isCorrect
    ? 60_000
    : nextStreak === 1
      ? 10 * 60_000
      : nextStreak === 2
        ? 12 * 3_600_000
        : 3 * 86_400_000;

  return {
    ...progress,
    [questionId]: {
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      streak: nextStreak,
      lastSeen: now,
      dueAt: now + delayMs,
    },
  };
}

export function isMastered(p?: QuestionProgress): boolean {
  return Boolean(p && p.streak >= 1 && p.correct >= p.wrong);
}

export function computeReadiness(progress: ProgressMap, pool: Question[] = QUESTIONS): {
  mastered: number;
  total: number;
  percent: number;
  missedCount: number;
  bmvReady: boolean;
} {
  let mastered = 0;
  let missedCount = 0;
  for (const q of pool) {
    const p = progress[q.id];
    if (isMastered(p)) mastered += 1;
    if (p && p.streak === 0 && p.wrong > 0) missedCount += 1;
  }
  const total = pool.length;
  const percent = total > 0 ? Math.round((mastered / total) * 100) : 0;
  return {
    mastered,
    total,
    percent,
    missedCount,
    bmvReady: percent >= 90,
  };
}

export function buildAdaptiveQueue(
  progress: ProgressMap,
  pool: Question[] = QUESTIONS,
  now: number = Date.now()
): Question[] {
  const scored = pool.map((q) => {
    const p = progress[q.id];
    let priority = 0;
    if (p && p.streak === 0 && p.wrong > 0) {
      priority = 0; // Missed recently — highest priority
    } else if (!p) {
      priority = 1; // Unseen
    } else if (p.dueAt <= now) {
      priority = 2; // Due for spaced review
    } else {
      priority = 3; // Already mastered
    }
    return { q, priority, jitter: Math.random() };
  });

  scored.sort((a, b) => (a.priority !== b.priority ? a.priority - b.priority : a.jitter - b.jitter));
  return scored.map((s) => s.q);
}

export function buildExamQuestions(count: number = 25): Question[] {
  const shuffled = [...QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getCategoryQuestions(category: CategoryId): Question[] {
  return QUESTIONS.filter((q) => q.category === category);
}
