const request = require('supertest');
const app = require('../src/app');

describe('App Routes', () => {
  it('GET / should return "WRONG"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toBe('WRONG');
  });

  it('GET /health should return JSON {status: "ok"}', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
