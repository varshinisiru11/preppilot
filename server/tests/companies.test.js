// Company data checks that need no database.
const companies = require('../src/data/companies');
const questions = require('../src/data/index');

describe('company profiles', () => {
  const categories = new Set(questions.map((item) => item.category));

  it('has at least 50 companies with unique slugs', () => {
    expect(companies.length).toBeGreaterThanOrEqual(50);
    expect(new Set(companies.map((item) => item.slug)).size).toBe(companies.length);
  });

  it('only links to topics that exist in the question bank', () => {
    companies.forEach((item) => {
      expect(item.categories.length).toBeGreaterThan(0);
      item.categories.forEach((name) => expect(categories.has(name)).toBe(true));
    });
  });

  it('gives every company rounds, tips and a summary', () => {
    companies.forEach((item) => {
      expect(item.rounds.length).toBeGreaterThan(0);
      expect(item.tips.length).toBeGreaterThan(0);
      expect(item.summary.length).toBeGreaterThan(10);
      expect(item.slug).toMatch(/^[a-z0-9-]+$/);
    });
  });
});
