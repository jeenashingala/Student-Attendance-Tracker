import React from 'react';
import { Check, X } from 'lucide-react';
import './AttendanceAction.css';

export default function AttendanceAction({
  disabled,
  onMarkPresent,
  onMarkAbsent,
}) {
  return (
    <div className="attendance-actions-grid">
      <button
        type="button"
        className="action-btn btn-present"
        disabled={disabled}
        onClick={onMarkPresent}
      >
        <Check size={19} strokeWidth={2.8} />
        <span>Present</span>
      </button>

      <button
        type="button"
        className="action-btn btn-absent"
        disabled={disabled}
        onClick={onMarkAbsent}
      >
        <X size={19} strokeWidth={2.8} />
        <span>Absent</span>
      </button>
    </div>
  );
}