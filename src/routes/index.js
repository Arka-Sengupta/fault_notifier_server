const express = require('express');
const router = express.Router();
const faultRoutes = require('./faultRoutes');
const userRoutes = require('./userRoutes');

router.use('/fault', faultRoutes);
router.use('/user', userRoutes);

module.exports = router;
