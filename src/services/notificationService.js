const { admin } = require('../config/firebase');
const dbService = require('./dbService');

exports.notifyUsers = async (deviceId, status) => {
  const clientTokens = await dbService.getUserTokensByRole('client');
  const electricianTokens = await dbService.getUserTokensByRole('electrician');
  const message = {
    notification: {
      title: 'Fault Detected',
      body: `${deviceId} has a fault: ${status}`
    }
  };
  for (const token of [...clientTokens, ...electricianTokens]) {
    await admin.messaging().send({ ...message, token });
  }
};
