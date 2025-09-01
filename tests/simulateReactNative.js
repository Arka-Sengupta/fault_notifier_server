// Simulate React Native app sending FCM token to server
const fetch = require('node-fetch');

const SERVER_URL = 'http://localhost:3000/api/user/register-token';
const testPayload = {
  userId: 'client_123',
  role: 'client',
  fcmToken: 'test_fcm_token_123'
};

fetch(SERVER_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(testPayload)
})
  .then(res => res.json())
  .then(data => {
    console.log('Server response:', data);
  })
  .catch(err => {
    console.error('Error:', err);
  });
