const express = require('express');
const { askCoachController } = require('../controllers/coachController');

const router = express.Router();
router.post('/ask', askCoachController);

module.exports = router;
