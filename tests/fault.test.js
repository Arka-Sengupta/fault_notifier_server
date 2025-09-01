const request = require('supertest');
const express = require('express');
const faultRoutes = require('../src/routes/faultRoutes');
const app = express();
app.use(express.json());
app.use('/fault', faultRoutes);

describe('POST /fault', () => {
  it('should reject unauthorized requests', async () => {
    const res = await request(app)
      .post('/fault')
      .send({ deviceId: 'light_101', status: 'FAULT', timestamp: '2025-08-29T17:45:00Z' });
    expect(res.statusCode).toBe(401);
  });
});
