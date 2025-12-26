// src/pages/AssignmentPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import DifficultyBadge from '../components/DifficultyBadge';

function AssignmentPage() {
  const [assignment, setAssignment] = useState(null);
  const [currentDifficulty, setCurrentDifficulty] = useState('');
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignment();
  }, []);

  const fetchAssignment = async () => {
    try {
      const response = await api.get('/assignment/current');
      setAssignment(response.data.assignment);
      setCurrentDifficulty(response.data.currentDifficulty);
      
      // Initialize answers array
      const initialAnswers = response.data.assignment.questions.map((_, idx) => ({
        questionIndex: idx,
        answer: ''
      }));
      setAnswers(initialAnswers);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching assignment:', error);
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionIndex, value) => {
    const updatedAnswers = [...answers];
    updatedAnswers[questionIndex].answer = value;
    setAnswers(updatedAnswers);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await api.post('/assignment/submit', {
        assignmentId: assignment._id,
        answers
      });
      
      setResult(response.data);
      setSubmitting(false);
    } catch (error) {
      console.error('Error submitting assignment:', error);
      setSubmitting(false);
      alert('Failed to submit assignment');
    }
  };

  if (loading) {
    return <div className="loading">Loading assignment...</div>;
  }

  if (!assignment) {
    return (
      <div className="no-assignment">
        <h2>No Assignment Available</h2>
        <p>No assignments found for your current difficulty level.</p>
        <button onClick={() => navigate('/student')}>Back to Dashboard</button>
      </div>
    );
  }

  if (result) {
    return (
      <div className="result-container">
        <div className="result-card">
          <h1>Assignment Completed! 🎉</h1>
          
          <div className="result-score">
            <h2>Your Score: {result.score}%</h2>
          </div>

          <div className="result-adaptive">
            <p><strong>Previous Difficulty:</strong> <DifficultyBadge difficulty={result.previousDifficulty} /></p>
            <p><strong>Next Difficulty:</strong> <DifficultyBadge difficulty={result.nextDifficulty} /></p>
          </div>

          <div className="result-feedback">
            <p>{result.feedback}</p>
          </div>

          <button onClick={() => navigate('/student')} className="btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="assignment-container">
      <div className="assignment-header">
        <h1>{assignment.title}</h1>
        <DifficultyBadge difficulty={currentDifficulty} />
      </div>

      <p className="assignment-description">{assignment.description}</p>

      <form onSubmit={handleSubmit} className="assignment-form">
        {assignment.questions.map((question, idx) => (
          <div key={idx} className="question-card">
            <h3>Question {idx + 1} ({question.points} points)</h3>
            <p>{question.questionText}</p>
            
            <input
              type="text"
              placeholder="Your answer"
              value={answers[idx]?.answer || ''}
              onChange={(e) => handleAnswerChange(idx, e.target.value)}
              required
            />
          </div>
        ))}

        <button type="submit" disabled={submitting} className="btn-submit">
          {submitting ? 'Submitting...' : 'Submit Assignment'}
        </button>
      </form>
    </div>
  );
}

export default AssignmentPage;