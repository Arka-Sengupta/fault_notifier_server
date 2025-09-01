const request = require('supertest');
const express = require('express');
const userRoutes = require('../src/routes/userRoutes');
const app = express();
app.use(express.json());
app.use('/user', userRoutes);

describe('POST /user/register-token', () => {
  it('should return 400 for invalid input', async () => {
    const res = await request(app)
      .post('/user/register-token')
      .send({ userId: 'client_123', role: 'client' }); // missing fcmToken
    expect(res.statusCode).toBe(400);
  });
});
