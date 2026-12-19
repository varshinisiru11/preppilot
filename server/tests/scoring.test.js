// Pure-logic tests: answer scoring and question bank integrity. No database required.
const { evaluateAnswer, tokenize, average } = require('../src/utils/scoring');
const { computeStreak, dayKey } = require('../src/utils/streak');
const questions = require('../src/data/index');

describe('evaluateAnswer', () => {
  const keywords = ['closure', 'lexical scope|outer scope', 'function', 'variable'];

  test('scores by the share of key ideas present', () => {
    const result = evaluateAnswer('A closure is a function that keeps outer scope variables.', keywords);
    expect(result.score).toBe(100);
    expect(result.missed).toEqual([]);
  });

  test('reports matched and missed keywords', () => {
    const result = evaluateAnswer('It is a function.', keywords);
    expect(result.matched).toEqual(['function']);
    expect(result.missed).toEqual(['closure', 'lexical scope', 'variable']);
    expect(result.score).toBe(25);
  });

  test('matches plurals and word endings', () => {
    expect(tokenize('caching')).toEqual(tokenize('caches'));
    expect(evaluateAnswer('Many variables', ['variable']).score).toBe(100);
  });

  test('empty answer scores zero with a hint', () => {
    const result = evaluateAnswer('   ', keywords);
    expect(result.score).toBe(0);
    expect(result.notes[0]).toMatch(/did not write/i);
  });

  test('handles a question with no keywords', () => {
    expect(evaluateAnswer('anything', []).score).toBe(0);
  });
});

describe('average', () => {
  test('rounds and handles empty input', () => {
    expect(average([50, 75])).toBe(63);
    expect(average([])).toBe(0);
  });
});

describe('streak', () => {
  const day = 24 * 60 * 60 * 1000;
  const today = Date.UTC(2026, 0, 10, 12);

  test('counts consecutive days ending today', () => {
    const days = new Set([dayKey(today, 0), dayKey(today - day, 0), dayKey(today - 2 * day, 0)]);
    expect(computeStreak(days, today, 0)).toBe(3);
  });

  test('stays alive when the last practice was yesterday', () => {
    const days = new Set([dayKey(today - day, 0)]);
    expect(computeStreak(days, today, 0)).toBe(1);
  });

  test('resets after a missed day', () => {
    const days = new Set([dayKey(today - 2 * day, 0)]);
    expect(computeStreak(days, today, 0)).toBe(0);
  });
});

describe('question bank', () => {
  test('slugs are unique and fields are filled in', () => {
    const slugs = new Set(questions.map((item) => item.slug));
    expect(slugs.size).toBe(questions.length);
    questions.forEach((item) => {
      expect(['easy', 'medium', 'hard']).toContain(item.difficulty);
      expect(item.question.length).toBeGreaterThan(10);
      expect(item.answer.length).toBeGreaterThan(40);
      expect(item.keywords.length).toBeGreaterThanOrEqual(4);
    });
  });

  test('every model answer covers most of its own key ideas', () => {
    questions.forEach((item) => {
      expect(evaluateAnswer(item.answer, item.keywords).score).toBeGreaterThanOrEqual(60);
    });
  });
});
