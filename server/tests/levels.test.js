const { xpForAttempt, describeLevel, levelFromXp, buildWorlds, buildBadges } = require('../src/utils/levels');

describe('XP and levels', () => {
  it('awards more XP for better scores and 1.5x for mock answers', () => {
    expect(xpForAttempt({ score: 0, mode: 'practice' })).toBe(10);
    expect(xpForAttempt({ score: 100, mode: 'practice' })).toBe(50);
    expect(xpForAttempt({ score: 100, mode: 'mock' })).toBe(75);
  });

  it('maps XP to levels at the documented thresholds', () => {
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(99)).toBe(1);
    expect(levelFromXp(100)).toBe(2);
    expect(levelFromXp(300)).toBe(3);
    expect(levelFromXp(600)).toBe(4);
  });

  it('reports progress inside the current level', () => {
    expect(describeLevel(350)).toMatchObject({ level: 3, title: 'Navigator', from: 300, to: 600, pct: 17 });
  });
});

describe('worlds and badges', () => {
  const cats = [
    { category: 'A', total: 10, practiced: 0, mastery: 0 },
    { category: 'B', total: 10, practiced: 3, mastery: 40 },
    { category: 'C', total: 10, practiced: 5, mastery: 55 },
    { category: 'D', total: 10, practiced: 8, mastery: 75 },
  ];

  it('computes the stage from coverage and mastery', () => {
    const stages = buildWorlds(cats, 5).map((w) => w.stage);
    expect(stages).toEqual([0, 1, 2, 3]);
  });

  it('unlocks two topics per level', () => {
    const worlds = buildWorlds(cats, 1);
    expect(worlds.map((w) => w.unlocked)).toEqual([true, true, false, false]);
    expect(worlds[2].unlockLevel).toBe(2);
  });

  it('earns badges from activity', () => {
    const worlds = buildWorlds(cats, 5);
    const badges = buildBadges({ attempts: 12, streak: 3, mocks: 0, bestScore: 100, level: 5, worlds });
    const earned = badges.filter((b) => b.earned).map((b) => b.id);
    expect(earned).toEqual(expect.arrayContaining(['first', 'ten', 'streak3', 'perfect', 'summit', 'lvl5']));
    expect(earned).not.toContain('mock');
  });
});
