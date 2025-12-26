// controllers/studentController.js
const User = require('../models/User');
const Submission = require('../models/Submission');

// Get student dashboard data
exports.getDashboard = async (req, res) => {
  try {
    const studentId = req.session.userId;
    
    // Get student info
    const student = await User.findById(studentId).select('-password');
    
    // Get recent submissions
    const submissions = await Submission.find({ student: studentId })
      .populate('assignment', 'title difficulty')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      student: {
        name: student.name,
        currentDifficulty: student.currentDifficulty,
        lastScore: student.lastScore
      },
      recentSubmissions: submissions
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};