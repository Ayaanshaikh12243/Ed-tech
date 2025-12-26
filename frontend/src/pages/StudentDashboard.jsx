// src/pages/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import DifficultyBadge from '../components/DifficultyBadge';

function StudentDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/student/dashboard');
      setDashboardData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const { student, recentSubmissions } = dashboardData;

  return (
    <div className="dashboard-container">
      <h1>Student Dashboard</h1>

      {/* Current Status Card */}
      <div className="card status-card">
        <h2>Your Current Status</h2>
        <div className="status-info">
          <div className="status-item">
            <span className="label">Current Difficulty Level:</span>
            <DifficultyBadge difficulty={student.currentDifficulty} />
          </div>
          <div className="status-item">
            <span className="label">Last Score:</span>
            <span className="score">
              {student.lastScore !== null ? `${student.lastScore}%` : 'No submissions yet'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-grid">
        <Link to="/student/assignment" className="action-card">
          <h3>📝 Take Assignment</h3>
          <p>Complete your adaptive assignment</p>
        </Link>
        
        <Link to="/student/poll" className="action-card">
          <h3>📊 Engagement Poll</h3>
          <p>Share your feedback</p>
        </Link>
      </div>

      {/* Recent Submissions */}
      <div className="card">
        <h2>Recent Submissions</h2>
        {recentSubmissions.length > 0 ? (
          <table className="submissions-table">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Difficulty</th>
                <th>Score</th>
                <th>Next Level</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentSubmissions.map((submission) => (
                <tr key={submission._id}>
                  <td>{submission.assignment.title}</td>
                  <td><DifficultyBadge difficulty={submission.previousDifficulty} /></td>
                  <td>{submission.score}%</td>
                  <td><DifficultyBadge difficulty={submission.nextDifficulty} /></td>
                  <td>{new Date(submission.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">No submissions yet. Take your first assignment!</p>
        )}
      </div>

      {/* Adaptive Learning Info */}
      <div className="card info-card">
        <h3>🧠 How Adaptive Learning Works</h3>
        <ul>
          <li>Score ≥ 80% → Next assignment will be <strong>HARD</strong></li>
          <li>Score ≥ 50% → Next assignment will be <strong>MEDIUM</strong></li>
          <li>Score &lt; 50% → Next assignment will be <strong>EASY</strong></li>
        </ul>
      </div>
    </div>
  );
}

export default StudentDashboard;