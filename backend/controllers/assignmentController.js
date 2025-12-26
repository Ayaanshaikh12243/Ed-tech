// controllers/assignmentController.js
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const User = require('../models/User');

// Create assignment (Teacher)
exports.createAssignment = async (req, res) => {
  try {
    const { title, description, difficulty, questions } = req.body;

    const assignment = new Assignment({
      title,
      description,
      difficulty,
      questions,
      createdBy: req.session.userId
    });

    await assignment.save();
    res.status(201).json({ message: 'Assignment created', assignment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get assignment for student (based on their current difficulty)
exports.getAssignmentForStudent = async (req, res) => {
  try {
    const student = await User.findById(req.session.userId);
    
    // Find assignment matching student's current difficulty
    const assignment = await Assignment.findOne({ 
      difficulty: student.currentDifficulty 
    }).sort({ createdAt: -1 }); // Get most recent

    if (!assignment) {
      return res.status(404).json({ 
        message: `No ${student.currentDifficulty} assignment available` 
      });
    }

    res.json({ assignment, currentDifficulty: student.currentDifficulty });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Submit assignment and apply ADAPTIVE LOGIC
exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, answers } = req.body;
    const studentId = req.session.userId;

    // Fetch assignment and student
    const assignment = await Assignment.findById(assignmentId);
    const student = await User.findById(studentId);

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Calculate score (simple auto-grading)
    let score = 0;
    assignment.questions.forEach((q, idx) => {
      const studentAnswer = answers.find(a => a.questionIndex === idx);
      if (studentAnswer && studentAnswer.answer === q.correctAnswer) {
        score += q.points;
      }
    });

    // 🧠 ADAPTIVE LOGIC - Core Algorithm
    let nextDifficulty;
    if (score >= 80) {
      nextDifficulty = 'hard';
    } else if (score >= 50) {
      nextDifficulty = 'medium';
    } else {
      nextDifficulty = 'easy';
    }

    // Create submission
    const submission = new Submission({
      student: studentId,
      assignment: assignmentId,
      answers,
      score,
      previousDifficulty: student.currentDifficulty,
      nextDifficulty
    });
    await submission.save();

    // Update student's difficulty and last score
    student.currentDifficulty = nextDifficulty;
    student.lastScore = score;
    await student.save();

    res.json({
      message: 'Submission recorded',
      score,
      previousDifficulty: submission.previousDifficulty,
      nextDifficulty,
      feedback: `Based on your score of ${score}%, your next assignment will be ${nextDifficulty} level.`
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all assignments (Teacher view)
exports.getAllAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({ createdBy: req.session.userId })
      .sort({ createdAt: -1 });
    res.json({ assignments });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};