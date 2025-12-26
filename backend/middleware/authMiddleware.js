// middleware/authMiddleware.js

// Check if user is authenticated
exports.isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  return res.status(401).json({ message: 'Unauthorized' });
};

// Check if user is a student
exports.isStudent = (req, res, next) => {
  if (req.session && req.session.role === 'student') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied: Students only' });
};

// Check if user is a teacher
exports.isTeacher = (req, res, next) => {
  if (req.session && req.session.role === 'teacher') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied: Teachers only' });
};