// src/pages/PollPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function PollPage() {
  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchActivePoll();
  }, []);

  const fetchActivePoll = async () => {
    try {
      const response = await api.get('/poll/active');
      setPoll(response.data.poll);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching poll:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedOption === null) {
      alert('Please select an option');
      return;
    }

    try {
      await api.post('/poll/respond', {
        pollId: poll._id,
        selectedOption
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting poll:', error);
      alert(error.response?.data?.message || 'Failed to submit response');
    }
  };

  if (loading) {
    return <div className="loading">Loading poll...</div>;
  }

  if (!poll) {
    return (
      <div className="no-poll">
        <h2>No Active Polls</h2>
        <p>There are no active polls available at the moment.</p>
        <button onClick={() => navigate('/student')}>Back to Dashboard</button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="poll-success">
        <h2>✅ Response Submitted!</h2>
        <p>Thank you for your feedback.</p>
        <button onClick={() => navigate('/student')}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="poll-container">
      <div className="poll-card">
        <h1>📊 Engagement Poll</h1>
        <h2>{poll.question}</h2>

        <form onSubmit={handleSubmit}>
          <div className="poll-options">
            {poll.options.map((option, idx) => (
              <label key={idx} className={`poll-option ${selectedOption === idx ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="poll-option"
                  value={idx}
                  checked={selectedOption === idx}
                  onChange={() => setSelectedOption(idx)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>

          <button type="submit" className="btn-submit">
            Submit Response
          </button>
        </form>
      </div>
    </div>
  );
}

export default PollPage;