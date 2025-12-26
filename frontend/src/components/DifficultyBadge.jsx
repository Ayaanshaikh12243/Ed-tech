// src/components/DifficultyBadge.jsx
import React from 'react';

function DifficultyBadge({ difficulty }) {
  const colors = {
    easy: '#4caf50',
    medium: '#ff9800',
    hard: '#f44336'
  };

  return (
    <span 
      className="difficulty-badge" 
      style={{ backgroundColor: colors[difficulty] }}
    >
      {difficulty.toUpperCase()}
    </span>
  );
}

export default DifficultyBadge;