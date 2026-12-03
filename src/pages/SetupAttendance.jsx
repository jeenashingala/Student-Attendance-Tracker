import Header from '../components/Header';
import AttendanceForm from '../components/AttendanceForm';
import { History } from 'lucide-react';
import './SetupAttendance.css';

export default function SetupAttendance({
  initialValues,
  roster,
  onUpdateRoster,
  onStartAttendance,
  lastCompletedSession,
  onOpenLastSummary,
}) {
  return (
    <div className="setup-page-container">
      <div className="setup-card">
        <Header
          title="Set Up Attendance"
          subtitle="Step 1 of 2 · Prepare your class"
          rightAction={
            lastCompletedSession ? (
              <button
                type="button"
                className="history-shortcut-btn"
                onClick={onOpenLastSummary}
                title="View Last Summary"
              >
                <History size={18} />
              </button>
            ) : null
          }
        />

        <div className="setup-card-body">
          <p className="setup-welcome-note">
            <span aria-hidden="true">✨</span> A smoother way to take attendance.
          </p>
          <AttendanceForm
            initialValues={initialValues}
            roster={roster}
            onUpdateRoster={onUpdateRoster}
            onSubmit={onStartAttendance}
          />
        </div>
      </div>
    </div>
  );
}