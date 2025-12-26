// routes/teacherRoutes.js
const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const { isAuthenticated, isTeacher } = require('../middleware/authMiddleware');

router.get('/dashboard', isAuthenticated, isTeacher, teacherController.getDashboard);

module.exports = router;