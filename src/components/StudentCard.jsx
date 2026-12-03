import React from 'react';
import './StudentCard.css';

const AVATAR_COLORS = [
  '#3b82f6',
  '#10b981',
  '#8b5cf6',
  '#f59e0b',
  '#ec4899',
  '#06b6d4',
];

export default function StudentCard({
  student,
  isCurrent,
  onSelectStudent,
  onCycleStatus,
}) {
  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const avatarBg = AVATAR_COLORS[student.rollNumber % AVATAR_COLORS.length];
  const formattedRoll = String(student.rollNumber).padStart(2, '0');
  const statusClass = student.status.toLowerCase();

  return (
    <div
      className={`student-row-card ${isCurrent ? 'is-current' : ''}`}
      onClick={() => onSelectStudent(student.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectStudent(student.id);
        }
      }}
    >
      <div className="student-row-left">
        <div className="student-avatar" style={{ backgroundColor: avatarBg }}>
          {initials}
        </div>
        <div className="student-info">
          <span className="student-title">
            Roll {formattedRoll} - {student.name}
          </span>
          {isCurrent && <span className="current-tag">Active</span>}
        </div>
      </div>

      <button
        type="button"
        className={`status-pill-badge ${statusClass}`}
        onClick={(e) => {
          e.stopPropagation();
          onCycleStatus(student.id);
        }}
        title="Click to toggle status"
      >
        {student.status}
      </button>
    </div>
  );
}