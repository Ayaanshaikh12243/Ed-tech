// controllers/pollController.js
const Poll = require('../models/Poll');

// Create poll (Teacher)
exports.createPoll = async (req, res) => {
  try {
    const { question, options } = req.body;

    const poll = new Poll({
      question,
      options,
      createdBy: req.session.userId
    });

    await poll.save();
    res.status(201).json({ message: 'Poll created', poll });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get active poll (Student)
exports.getActivePoll = async (req, res) => {
  try {
    const studentId = req.session.userId;
    
    // Find active poll that student hasn't answered
    const poll = await Poll.findOne({
      isActive: true,
      'responses.student': { $ne: studentId }
    });

    if (!poll) {
      return res.json({ message: 'No active polls available', poll: null });
    }

    res.json({ poll });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Submit poll response (Student)
exports.submitPollResponse = async (req, res) => {
  try {
    const { pollId, selectedOption } = req.body;
    const studentId = req.session.userId;

    const poll = await Poll.findById(pollId);

    if (!poll) {
      return res.status(404).json({ message: 'Poll not found' });
    }

    // Check if student already responded
    const alreadyResponded = poll.responses.some(
      r => r.student.toString() === studentId
    );

    if (alreadyResponded) {
      return res.status(400).json({ message: 'You have already responded to this poll' });
    }

    // Add response
    poll.responses.push({
      student: studentId,
      selectedOption
    });

    await poll.save();
    res.json({ message: 'Response recorded' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get poll analytics (Teacher)
exports.getPollAnalytics = async (req, res) => {
  try {
    const polls = await Poll.find({ createdBy: req.session.userId })
      .sort({ createdAt: -1 });

    // Calculate response distribution for each poll
    const pollsWithAnalytics = polls.map(poll => {
      const distribution = poll.options.map((option, idx) => {
        const count = poll.responses.filter(r => r.selectedOption === idx).length;
        return {
          option,
          count,
          percentage: poll.responses.length > 0 
            ? ((count / poll.responses.length) * 100).toFixed(1)
            : 0
        };
      });

      return {
        _id: poll._id,
        question: poll.question,
        totalResponses: poll.responses.length,
        distribution,
        isActive: poll.isActive
      };
    });

    res.json({ polls: pollsWithAnalytics });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Toggle poll status (Teacher)
exports.togglePollStatus = async (req, res) => {
  try {
    const { pollId } = req.params;
    const poll = await Poll.findById(pollId);

    if (!poll) {
      return res.status(404).json({ message: 'Poll not found' });
    }

    poll.isActive = !poll.isActive;
    await poll.save();

    res.json({ message: 'Poll status updated', isActive: poll.isActive });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};