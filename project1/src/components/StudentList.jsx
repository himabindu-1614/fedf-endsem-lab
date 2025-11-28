import React from 'react';
import PropTypes from 'prop-types';
import './StudentList.css';

// A small palette for colorful avatars and accents
const COLORS = [
  '#6366f1', // indigo
  '#06b6d4', // teal
  '#f97316', // orange
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#0ea5e9', // sky
];

export default function StudentList({ students }) {
  if (!students || !students.length) return <p>No students to display.</p>;

  function initials(name) {
    if (!name) return '';
    const parts = name.split(' ');
    return (parts[0][0] || '') + (parts[1] ? parts[1][0] : '');
  }

  return (
    <ul className="student-list">
      {students.map((s) => {
        const color = COLORS[s.id % COLORS.length];
        const grad = `linear-gradient(135deg, ${color}99, ${color})`;
        return (
          <li key={s.id} className="student-item" style={{ borderLeft: `6px solid ${color}` }}>
            <div className="student-left">
              <div className="student-avatar" style={{ background: grad }} aria-hidden>
                {initials(s.name)}
              </div>
            </div>
            <div className="student-info">
              <div className="student-name">{s.name}</div>
              <div className="student-email">{s.email}</div>
            </div>
            <div className="student-actions">
              <small className="student-id">#{s.id}</small>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

StudentList.propTypes = {
  students: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
  })).isRequired,
};
