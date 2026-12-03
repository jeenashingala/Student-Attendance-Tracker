import { Check, X } from 'lucide-react';
import './AttendanceStats.css';

export default function AttendanceStats({
  layout = 'summary',
  total = 0,
  present = 0,
  absent = 0,
  pending = 0,
}) {
  if (layout === 'summary') {
    return (
      <div className="stats-grid-light">
        <div className="stat-card-light pastel-blue">
          <span className="stat-label-light">Total</span>
          <strong className="stat-value-light">{total}</strong>
          <span className="stat-sub-light">Students</span>
        </div>

        <div className="stat-card-light pastel-green">
          <span className="stat-label-light">Present</span>
          <strong className="stat-value-light">{present}</strong>
          <span className="stat-sub-light with-badge">
            Present <Check size={13} className="mini-badge green" />
          </span>
        </div>

        <div className="stat-card-light pastel-red">
          <span className="stat-label-light">Absent</span>
          <strong className="stat-value-light">{absent}</strong>
          <span className="stat-sub-light with-badge">
            Absent <X size={13} className="mini-badge red" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="stats-grid-compact">
      <div className="stat-card-compact present">
        <span className="stat-num-compact">{present}</span>
        <span className="stat-text-compact">Present</span>
      </div>

      <div className="stat-card-compact absent">
        <span className="stat-num-compact">{absent}</span>
        <span className="stat-text-compact">Absent</span>
      </div>

      <div className="stat-card-compact pending">
        <span className="stat-num-compact">{pending}</span>
        <span className="stat-text-compact">Pending</span>
      </div>
    </div>
  );
}