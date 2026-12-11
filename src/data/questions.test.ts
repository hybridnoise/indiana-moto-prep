import { describe, expect, it } from 'vitest';
import { CATEGORIES, QUESTIONS } from './questions';
import { buildAdaptiveQueue, buildExamQuestions, computeReadiness, recordAnswer } from '../lib/mastery';

describe('Indiana BMV Question Bank Integrity', () => {
  it('has unique IDs, valid answer indices, and manual citations for every question', () => {
    const ids = new Set<string>();
    const validCategories = new Set(CATEGORIES.map((c) => c.id));

    for (const q of QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(validCategories.has(q.category)).toBe(true);
      expect(q.choices.length).toBeGreaterThanOrEqual(3);
      expect(q.answerIndex).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex).toBeLessThan(q.choices.length);
      expect(q.explanation.trim().length).toBeGreaterThan(15);
      expect(q.manualRef.trim().length).toBeGreaterThan(5);
    }
  });

  it('covers all 10 manual categories and all 19 official manual check questions', () => {
    for (const cat of CATEGORIES) {
      const count = QUESTIONS.filter((q) => q.category === cat.id).length;
      expect(count).toBeGreaterThanOrEqual(4);
    }
    const officialChecks = QUESTIONS.filter((q) => q.isOfficialCheck);
    expect(officialChecks.length).toBe(19);
  });

  it('prioritizes missed questions in adaptive queue and tracks readiness accurately', () => {
    let progress = {};
    progress = recordAnswer(progress, 'in-1', false, 1000);
    progress = recordAnswer(progress, 'in-2', true, 1000);

    const queue = buildAdaptiveQueue(progress, QUESTIONS, 2000);
    expect(queue[0].id).toBe('in-1');

    const stats = computeReadiness(progress, QUESTIONS.slice(0, 2));
    expect(stats.mastered).toBe(1);
    expect(stats.missedCount).toBe(1);
    expect(stats.percent).toBe(50);
  });

  it('builds a 25-question BMV exam with no duplicates', () => {
    const exam = buildExamQuestions(25);
    expect(exam.length).toBe(25);
    expect(new Set(exam.map((q) => q.id)).size).toBe(25);
  });
});
