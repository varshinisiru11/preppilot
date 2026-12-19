// Keyword-coverage scoring for interview answers. No external AI service is used:
// each question lists the key ideas a good answer should contain, and we check which ones appear.

const MIN_GOOD_WORDS = 25;
const MAX_GOOD_WORDS = 300;

/** Reduces a word to a rough stem so "caches", "cached" and "caching" compare equal. */
const stem = (word) => {
  let token = word;
  if (token.length > 5) token = token.replace(/(ing|ed)$/, '');
  if (token.length > 3 && !token.endsWith('ss')) token = token.replace(/(es|s|e)$/, '');
  return token.slice(0, 6);
};

const tokenize = (text) =>
  String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map(stem);

/** An alternative matches when every one of its words (stemmed) appears somewhere in the answer. */
const alternativeMatches = (alternative, tokenSet) => {
  const words = tokenize(alternative);
  return words.length > 0 && words.every((word) => tokenSet.has(word));
};

const keywordLabel = (keyword) => keyword.split('|')[0].trim();

/**
 * @param {string} answerText
 * @param {string[]} keywords entries like "closure" or "lexical scope|outer scope"
 * @returns {{ score: number, matched: string[], missed: string[], wordCount: number, notes: string[] }}
 */
const evaluateAnswer = (answerText, keywords = []) => {
  const text = String(answerText || '');
  const tokenSet = new Set(tokenize(text));
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const matched = [];
  const missed = [];
  keywords.forEach((keyword) => {
    const hit = keyword.split('|').some((alternative) => alternativeMatches(alternative, tokenSet));
    (hit ? matched : missed).push(keywordLabel(keyword));
  });

  const score = keywords.length ? Math.round((matched.length / keywords.length) * 100) : 0;

  const notes = [];
  if (wordCount === 0) {
    notes.push('You did not write an answer. Even a rough attempt helps you remember it.');
  } else if (wordCount < MIN_GOOD_WORDS) {
    notes.push(`Your answer is short (${wordCount} words). Aim for about 40 to 150 words and add an example.`);
  } else if (wordCount > MAX_GOOD_WORDS) {
    notes.push(`Your answer is long (${wordCount} words). In an interview, aim for a clear answer in under two minutes.`);
  }
  if (score >= 80) notes.push('Great coverage of the key ideas.');
  else if (score >= 50) notes.push('Good start. Add the missing key ideas to make it complete.');
  else if (wordCount > 0) notes.push('Several key ideas are missing. Compare with the model answer below.');

  return { score, matched, missed, wordCount, notes };
};

const average = (values) =>
  values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0;

module.exports = { evaluateAnswer, tokenize, stem, average };
