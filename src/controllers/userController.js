const dbService = require('../services/dbService');
const { validateTokenInput } = require('../utils/validateInput');

exports.registerToken = async (req, res) => {
  const { userId, role, fcmToken } = req.body;
  if (!validateTokenInput(req.body)) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  try {
    await dbService.saveUserToken(userId, role, fcmToken);
    res.status(200).json({ message: 'Token registered.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
