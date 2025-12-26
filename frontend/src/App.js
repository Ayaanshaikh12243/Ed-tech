// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import api from './api';

// Pages
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AssignmentPage from './pages/AssignmentPage';
import PollPage from './pages/PollPage';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import './styles/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    api.get('/auth/session')
      .then(res => {
        setUser(res.data.user);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        {user && <Navbar user={user} setUser={setUser} />}
        
        <Routes>
          <Route path="/login" element={
            user ? <Navigate to={user.role === 'student' ? '/student' : '/teacher'} /> : <Login setUser={setUser} />
          } />

          <Route path="/student" element={
            <ProtectedRoute user={user} requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          } />

          <Route path="/student/assignment" element={
            <ProtectedRoute user={user} requiredRole="student">
              <AssignmentPage />
            </ProtectedRoute>
          } />

          <Route path="/student/poll" element={
            <ProtectedRoute user={user} requiredRole="student">
              <PollPage />
            </ProtectedRoute>
          } />

          <Route path="/teacher" element={
            <ProtectedRoute user={user} requiredRole="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          } />

          <Route path="/" element={<Navigate to={user ? (user.role === 'student' ? '/student' : '/teacher') : '/login'} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;