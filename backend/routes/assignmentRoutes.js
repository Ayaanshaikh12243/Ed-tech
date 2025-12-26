// routes/assignmentRoutes.js
const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignmentController');
const { isAuthenticated, isTeacher, isStudent } = require('../middleware/authMiddleware');

// Teacher routes
router.post('/create', isAuthenticated, isTeacher, assignmentController.createAssignment);
router.get('/all', isAuthenticated, isTeacher, assignmentController.getAllAssignments);

// Student routes
router.get('/current', isAuthenticated, isStudent, assignmentController.getAssignmentForStudent);
router.post('/submit', isAuthenticated, isStudent, assignmentController.submitAssignment);

module.exports = router;