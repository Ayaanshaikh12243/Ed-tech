// src/pages/TeacherDashboard.jsx
import React, { useState, useEffect } from 'react';
import api from '../api';
import DifficultyBadge from '../components/DifficultyBadge';

function TeacherDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [pollData, setPollData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Assignment form state
  const [showAssignmentForm, setShowAssignmentForm] = useState(false);
  const [assignmentForm, setAssignmentForm] = useState({
    title: '',
    description: '',
    difficulty: 'medium',
    questions: [{ questionText: '', correctAnswer: '', points: 10 }]
  });

  // Poll form state
  const [showPollForm, setShowPollForm] = useState(false);
  const [pollForm, setPollForm] = useState({
    question: '',
    options: ['', '', '', '']
  });

  useEffect(() => {
    fetchDashboard();
    fetchPolls();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/teacher/dashboard');
      setDashboardData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      setLoading(false);
    }
  };

  const fetchPolls = async () => {
    try {
      const response = await api.get('/poll/analytics');
      setPollData(response.data);
    } catch (error) {
      console.error('Error fetching polls:', error);
    }
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    
    try {
      await api.post('/assignment/create', assignmentForm);
      alert('Assignment created successfully!');
      setShowAssignmentForm(false);
      setAssignmentForm({
        title: '',
        description: '',
        difficulty: 'medium',
        questions: [{ questionText: '', correctAnswer: '', points: 10 }]
      });
      fetchDashboard();
    } catch (error) {
      console.error('Error creating assignment:', error);
      alert('Failed to create assignment');
    }
  };

  const handleCreatePoll = async (e) => {
    e.preventDefault();
    
    try {
      await api.post('/poll/create', pollForm);
      alert('Poll created successfully!');
      setShowPollForm(false);
      setPollForm({
        question: '',
        options: ['', '', '', '']
      });
      fetchPolls();
    } catch (error) {
      console.error('Error creating poll:', error);
      alert('Failed to create poll');
    }
  };

  const addQuestion = () => {
    setAssignmentForm({
      ...assignmentForm,
      questions: [...assignmentForm.questions, { questionText: '', correctAnswer: '', points: 10 }]
    });
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const { students, recentSubmissions, analytics } = dashboardData;

  return (
    <div className="dashboard-container teacher-dashboard">
      <h1>Teacher Dashboard</h1>

      {/* Analytics Cards */}
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Total Students</h3>
          <div className="analytics-value">{analytics.totalStudents}</div>
        </div>
        
        <div className="analytics-card">
          <h3>Average Score</h3>
          <div className="analytics-value">{analytics.averageScore}%</div>
        </div>

        <div className="analytics-card">
          <h3>Difficulty Distribution</h3>
          <div className="difficulty-dist">
            <div>Easy: {analytics.difficultyDistribution.easy}</div>
            <div>Medium: {analytics.difficultyDistribution.medium}</div>
            <div>Hard: {analytics.difficultyDistribution.hard}</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button onClick={() => setShowAssignmentForm(!showAssignmentForm)} className="btn-primary">
          {showAssignmentForm ? 'Cancel' : '+ Create Assignment'}
        </button>
        <button onClick={() => setShowPollForm(!showPollForm)} className="btn-primary">
          {showPollForm ? 'Cancel' : '+ Create Poll'}
        </button>
      </div>

      {/* Assignment Form */}
      {showAssignmentForm && (
        <div className="card form-card">
          <h2>Create New Assignment</h2>
          <form onSubmit={handleCreateAssignment}>
            <input
              type="text"
              placeholder="Assignment Title"
              value={assignmentForm.title}
              onChange={(e) => setAssignmentForm({...assignmentForm, title: e.target.value})}
              required
            />
            
            <textarea
              placeholder="Description"
              value={assignmentForm.description}
              onChange={(e) => setAssignmentForm({...assignmentForm, description: e.target.value})}
              required
            />

            <select
              value={assignmentForm.difficulty}
              onChange={(e) => setAssignmentForm({...assignmentForm, difficulty: e.target.value})}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>

            <h3>Questions</h3>
            {assignmentForm.questions.map((q, idx) => (
              <div key={idx} className="question-form">
                <input
                  type="text"
                  placeholder="Question Text"
                  value={q.questionText}
                  onChange={(e) => {
                    const updated = [...assignmentForm.questions];
                    updated[idx].questionText = e.target.value;
                    setAssignmentForm({...assignmentForm, questions: updated});
                  }}
                  required
                />
                <input
                  type="text"
                  placeholder="Correct Answer"
                  value={q.correctAnswer}
                  onChange={(e) => {
                    const updated = [...assignmentForm.questions];
                    updated[idx].correctAnswer = e.target.value;
                    setAssignmentForm({...assignmentForm, questions: updated});
                  }}
                  required
                />
                <input
                  type="number"
                  placeholder="Points"
                  value={q.points}
                  onChange={(e) => {
                    const updated = [...assignmentForm.questions];
                    updated[idx].points = parseInt(e.target.value);
                    setAssignmentForm({...assignmentForm, questions: updated});
                  }}
                  required
                />
              </div>
            ))}

            <button type="button" onClick={addQuestion} className="btn-secondary">+ Add Question</button>
            <button type="submit" className="btn-submit">Create Assignment</button>
          </form>
        </div>
      )}

      {/* Poll Form */}
      {showPollForm && (
        <div className="card form-card">
          <h2>Create New Poll</h2>
          <form onSubmit={handleCreatePoll}>
            <input
              type="text"
              placeholder="Poll Question"
              value={pollForm.question}
              onChange={(e) => setPollForm({...pollForm, question: e.target.value})}
              required
            />

            <h3>Options</h3>
            {pollForm.options.map((option, idx) => (
              <input
                key={idx}
                type="text"
                placeholder={`Option ${idx + 1}`}
                value={option}
                onChange={(e) => {
                  const updated = [...pollForm.options];
                  updated[idx] = e.target.value;
                  setPollForm({...pollForm, options: updated});
                }}
                required
              />
            ))}

            <button type="submit" className="btn-submit">Create Poll</button>
          </form>
        </div>
      )}

      {/* Student Performance Table */}
      <div className="card">
        <h2>Student Performance</h2>
        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Current Difficulty</th>
              <th>Last Score</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td><DifficultyBadge difficulty={student.currentDifficulty} /></td>
                <td>{student.lastScore !== null ? `${student.lastScore}%` : 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Poll Analytics */}
      {pollData && pollData.polls.length > 0 && (
        <div className="card">
          <h2>Poll Analytics</h2>
          {pollData.polls.map((poll) => (
            <div key={poll._id} className="poll-analytics">
              <h3>{poll.question}</h3>
              <p>Total Responses: {poll.totalResponses}</p>
              <div className="poll-results">
                {poll.distribution.map((item, idx) => (
                  <div key={idx} className="poll-result-bar">
                    <span className="option-label">{item.option}</span>
                    <div className="bar-container">
                      <div className="bar" style={{width: `${item.percentage}%`}}></div>
                      <span className="bar-label">{item.count} ({item.percentage}%)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TeacherDashboard;