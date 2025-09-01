const express = require('express');
const router = express.Router();
const faultController = require('../controllers/faultController');

router.post('/', faultController.handleFault);
router.get('/history/:deviceId', faultController.getFaultHistory);

module.exports = router;
