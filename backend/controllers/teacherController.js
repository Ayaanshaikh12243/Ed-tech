// controllers/teacherController.js
const User = require('../models/User');
const Submission = require('../models/Submission');
const Assignment = require('../models/Assignment');

// Get teacher dashboard with student performance analytics
exports.getDashboard = async (req, res) => {
  try {
    const teacherId = req.session.userId;

    // Get all students
    const students = await User.find({ role: 'student' })
      .select('name email currentDifficulty lastScore');

    // Get submission stats
    const submissions = await Submission.find()
      .populate('student', 'name')
      .populate('assignment', 'title difficulty')
      .sort({ createdAt: -1 })
      .limit(20);

    // Calculate difficulty distribution
    const difficultyDistribution = {
      easy: students.filter(s => s.currentDifficulty === 'easy').length,
      medium: students.filter(s => s.currentDifficulty === 'medium').length,
      hard: students.filter(s => s.currentDifficulty === 'hard').length
    };

    // Calculate average score
    const avgScore = submissions.length > 0
      ? submissions.reduce((sum, s) => sum + s.score, 0) / submissions.length
      : 0;

    res.json({
      students,
      recentSubmissions: submissions,
      analytics: {
        totalStudents: students.length,
        difficultyDistribution,
        averageScore: avgScore.toFixed(2)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};