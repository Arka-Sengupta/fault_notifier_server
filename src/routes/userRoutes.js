const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/register-token', userController.registerToken);

module.exports = router;
