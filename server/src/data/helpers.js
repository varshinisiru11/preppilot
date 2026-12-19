// Shared builder for the extra question files. `keywords` use "a|b" for accepted alternatives.
const DEFAULT_TIP = 'Define it in one sentence, then give a short example from a project or code you have written.';

/** cat('Java', 'java', [[slugSuffix, difficulty, question, answer, keywords, tip?], ...]) */
const cat = (category, prefix, rows) =>
  rows.map(([id, difficulty, question, answer, keywords, tips]) => ({
    slug: `${prefix}-${id}`,
    category,
    difficulty,
    question,
    answer,
    keywords,
    tips: tips || DEFAULT_TIP,
  }));

module.exports = { cat, DEFAULT_TIP };
