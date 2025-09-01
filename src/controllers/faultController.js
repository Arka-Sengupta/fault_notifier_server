const dbService = require('../services/dbService');
const notificationService = require('../services/notificationService');
const { validateFaultInput } = require('../utils/validateInput');

exports.handleFault = async (req, res) => {
  const apiKey = req.headers['x-api-key'];
  if (apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const { deviceId, status, timestamp } = req.body;
  if (!validateFaultInput(req.body)) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  try {
    await dbService.saveFaultEvent(deviceId, status, timestamp);
    await notificationService.notifyUsers(deviceId, status);
    res.status(200).json({ message: 'Fault processed and notifications sent.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFaultHistory = async (req, res) => {
  const { deviceId } = req.params;
  try {
    const history = await dbService.getFaultHistory(deviceId);
    res.status(200).json({ deviceId, history });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
