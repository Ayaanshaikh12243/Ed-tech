// routes/pollRoutes.js
const express = require('express');
const router = express.Router();
const pollController = require('../controllers/pollController');
const { isAuthenticated, isTeacher, isStudent } = require('../middleware/authMiddleware');

// Teacher routes
router.post('/create', isAuthenticated, isTeacher, pollController.createPoll);
router.get('/analytics', isAuthenticated, isTeacher, pollController.getPollAnalytics);
router.patch('/:pollId/toggle', isAuthenticated, isTeacher, pollController.togglePollStatus);

// Student routes
router.get('/active', isAuthenticated, isStudent, pollController.getActivePoll);
router.post('/respond', isAuthenticated, isStudent, pollController.submitPollResponse);

module.exports = router;