// Auth routes: registration, login, profile, and the auth middleware.
const request = require('supertest');
const app = require('../src/app');
const { createUserAndToken } = require('./helpers');

const registerBody = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  password: 'secret1',
};

describe('auth', () => {
  test('registers a user without returning the password', async () => {
    const res = await request(app).post('/api/auth/register').send(registerBody);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.user.email).toBe('ada@example.com');
    expect(res.body.user.name).toBe('Ada Lovelace');
    expect(res.body.user.password).toBeUndefined();
    expect(typeof res.body.token).toBe('string');
  });

  test('rejects a duplicate email', async () => {
    await request(app).post('/api/auth/register').send(registerBody);
    const res = await request(app).post('/api/auth/register').send(registerBody);

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  test('rejects invalid registration input', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'A',
      email: 'not-an-email',
      password: '123',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(Array.isArray(res.body.errors)).toBe(true);
    expect(res.body.errors.map((item) => item.field)).toEqual(
      expect.arrayContaining(['name', 'email', 'password'])
    );
  });

  test('logs in with the right password', async () => {
    await request(app).post('/api/auth/register').send(registerBody);
    const res = await request(app).post('/api/auth/login').send({
      email: 'ada@example.com',
      password: 'secret1',
    });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.password).toBeUndefined();
    expect(res.body.token).toBeTruthy();
  });

  test('uses one message for a wrong password and an unknown email', async () => {
    await request(app).post('/api/auth/register').send(registerBody);
    const wrong = await request(app).post('/api/auth/login').send({
      email: 'ada@example.com',
      password: 'nope123',
    });
    const unknown = await request(app).post('/api/auth/login').send({
      email: 'missing@example.com',
      password: 'secret1',
    });

    expect(wrong.status).toBe(401);
    expect(unknown.status).toBe(401);
    expect(wrong.body.message).toBe('Invalid email or password');
    expect(unknown.body.message).toBe(wrong.body.message);
  });

  test('rejects /me without a token and with a bad token', async () => {
    const missing = await request(app).get('/api/auth/me');
    const invalid = await request(app).get('/api/auth/me').set('Authorization', 'Bearer not-a-token');

    expect(missing.status).toBe(401);
    expect(invalid.status).toBe(401);
    expect(invalid.body.message).toBe('Invalid token');
  });

  test('returns the current user and updates the name', async () => {
    const registered = await request(app).post('/api/auth/register').send(registerBody);
    const token = registered.body.token;

    const me = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
    expect(me.status).toBe(200);
    expect(me.body.user.email).toBe('ada@example.com');
    expect(me.body.user.password).toBeUndefined();

    const updated = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Ada Byron' });
    expect(updated.status).toBe(200);
    expect(updated.body.user.name).toBe('Ada Byron');
  });

  test('changes the password and rejects a wrong current password', async () => {
    const { token } = await createUserAndToken({ email: 'grace@example.com', password: 'secret1' });

    const failure = await request(app)
      .patch('/api/auth/password')
      .set('Authorization', `Bearer ${token}`)
      .send({ currentPassword: 'wrong12', newPassword: 'newsecret' });
    expect(failure.status).toBe(401);

    const same = await request(app)
      .patch('/api/auth/password')
      .set('Authorization', `Bearer ${token}`)
      .send({ currentPassword: 'secret1', newPassword: 'secret1' });
    expect(same.status).toBe(400);

    const success = await request(app)
      .patch('/api/auth/password')
      .set('Authorization', `Bearer ${token}`)
      .send({ currentPassword: 'secret1', newPassword: 'newsecret' });
    expect(success.status).toBe(200);

    const login = await request(app).post('/api/auth/login').send({
      email: 'grace@example.com',
      password: 'newsecret',
    });
    expect(login.status).toBe(200);
  });
});
