// models/Poll.js
const mongoose = require('mongoose');

const pollSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Response tracking
  responses: [{
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    selectedOption: {
      type: Number, // Index of selected option
      required: true
    },
    respondedAt: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Poll', pollSchema);