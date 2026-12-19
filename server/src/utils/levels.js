// Level system: XP from attempts, level curve, per-topic worlds with 3 stages, and badges. All derived, no migration.
const TITLES = ['Rookie', 'Cadet', 'Navigator', 'Co-pilot', 'Pilot', 'Captain', 'Commander', 'Ace', 'Legend'];

const xpForAttempt = (a) => Math.round((10 + a.score * 0.4) * (a.mode === 'mock' ? 1.5 : 1));
const levelStart = (level) => 50 * level * (level - 1);
const levelFromXp = (xp) => Math.max(1, Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2));

const describeLevel = (xp) => {
  const level = levelFromXp(xp);
  const from = levelStart(level);
  const to = levelStart(level + 1);
  return { xp, level, title: TITLES[Math.min(level - 1, TITLES.length - 1)], from, to, pct: Math.round(((xp - from) / (to - from)) * 100) };
};

// Stage 1 Takeoff: 3 answers. Stage 2 Cruise: half the topic at 50%+. Stage 3 Summit: 80% of the topic at 70%+.
const stageFor = ({ practiced, total, mastery }) => {
  if (total && practiced / total >= 0.8 && mastery >= 70) return 3;
  if (total && practiced / total >= 0.5 && mastery >= 50) return 2;
  return practiced >= 3 ? 1 : 0;
};

const buildWorlds = (byCategory, level) =>
  byCategory.map((c, i) => {
    const unlockLevel = Math.floor(i / 2) + 1;
    return { ...c, unlockLevel, unlocked: level >= unlockLevel, stage: stageFor(c) };
  });

const buildBadges = ({ attempts, streak, mocks, bestScore, level, worlds }) =>
  [
    { id: 'first', name: 'First flight', hint: 'Answer 1 question', earned: attempts >= 1 },
    { id: 'ten', name: 'Warm-up', hint: 'Answer 10 questions', earned: attempts >= 10 },
    { id: 'fifty', name: 'Frequent flyer', hint: 'Answer 50 questions', earned: attempts >= 50 },
    { id: 'streak3', name: 'On a roll', hint: '3-day streak', earned: streak >= 3 },
    { id: 'streak7', name: 'Week warrior', hint: '7-day streak', earned: streak >= 7 },
    { id: 'mock', name: 'Under pressure', hint: 'Finish a mock interview', earned: mocks >= 1 },
    { id: 'perfect', name: 'Full marks', hint: 'Score 100 on an answer', earned: bestScore >= 100 },
    { id: 'summit', name: 'Summit', hint: 'Reach stage 3 in any topic', earned: worlds.some((w) => w.stage === 3) },
    { id: 'lvl5', name: 'Pilot wings', hint: 'Reach level 5', earned: level >= 5 },
  ];

module.exports = { xpForAttempt, describeLevel, levelFromXp, buildWorlds, buildBadges };
