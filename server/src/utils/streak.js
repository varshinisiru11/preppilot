// Day bucketing and streak counting in the user's local time.
const DAY_MS = 24 * 60 * 60 * 1000;

/** YYYY-MM-DD for a timestamp in the user's local time (offset = Date.getTimezoneOffset() minutes). */
const dayKey = (time, offsetMinutes) =>
  new Date(new Date(time).getTime() - offsetMinutes * 60000).toISOString().slice(0, 10);

const computeStreak = (daySet, today, offsetMinutes) => {
  let cursor = new Date(today).getTime();
  // Streak stays alive if the user has not practised yet today but did yesterday.
  if (!daySet.has(dayKey(cursor, offsetMinutes))) cursor -= DAY_MS;
  let streak = 0;
  while (daySet.has(dayKey(cursor, offsetMinutes))) {
    streak += 1;
    cursor -= DAY_MS;
  }
  return streak;
};

module.exports = { DAY_MS, dayKey, computeStreak };
