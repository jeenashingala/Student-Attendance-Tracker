import React from 'react';
import './AttendanceFooter.css';

export default function AttendanceFooter({
  total,
  present,
  absent,
  pending,
  students,
}) {
  const presentRolls = students
    .filter((s) => s.status === 'Present')
    .map((s) => s.rollNumber)
    .join(', ');

  const absentRolls = students
    .filter((s) => s.status === 'Absent')
    .map((s) => s.rollNumber)
    .join(', ');

  return (
    <footer className="attendance-sticky-footer">
      <div className="footer-counts-row">
        <span className="footer-metric">
          <span className="dot blue" /> Total: <strong>{total}</strong>
        </span>
        <span className="footer-metric">
          <span className="dot green" /> Present: <strong>{present}</strong>
        </span>
        <span className="footer-metric">
          <span className="dot red" /> Absent: <strong>{absent}</strong>
        </span>
        <span className="footer-metric">
          <span className="dot grey" /> Pending: <strong>{pending}</strong>
        </span>
      </div>

      <div className="footer-rolls-strip">
        <div className="roll-strip-pill present">
          Present: {presentRolls || '—'}
        </div>
        <div className="roll-strip-pill absent">
          Absent: {absentRolls || '—'}
        </div>
      </div>
    </footer>
  );
}