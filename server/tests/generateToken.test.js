const jwt = require('jsonwebtoken');
const generateToken = require('../src/utils/generateToken');

const DAY = 24 * 60 * 60;
const lifetime = (token) => {
  const { iat, exp } = jwt.decode(token);
  return exp - iat;
};

describe('generateToken', () => {
  it('uses the configured lifetime by default', () => {
    expect(lifetime(generateToken('abc'))).toBe(7 * DAY);
  });

  it('lasts 30 days when the user chose "remember me"', () => {
    expect(lifetime(generateToken('abc', true))).toBe(30 * DAY);
  });

  it('carries the user id', () => {
    expect(jwt.decode(generateToken('abc123')).id).toBe('abc123');
  });
});
