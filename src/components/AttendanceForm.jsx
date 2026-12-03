import { useState } from 'react';
import {
  Users,
  BookOpen,
  Calendar,
  Volume2,
  UserPlus,
  Trash2,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from 'lucide-react';
import './AttendanceForm.css';

export default function AttendanceForm({
  initialValues,
  roster,
  onUpdateRoster,
  onSubmit,
}) {
  const [className, setClassName] = useState(initialValues.className || '');
  const [subjectName, setSubjectName] = useState(initialValues.subjectName || '');
  const [attendanceDate, setAttendanceDate] = useState(
    initialValues.attendanceDate || new Date().toISOString().split('T')[0]
  );
  const [voiceEnabled, setVoiceEnabled] = useState(
    initialValues.voiceEnabled !== undefined ? initialValues.voiceEnabled : true
  );
  const [error, setError] = useState('');

  // Roster editor state
  const [showRosterEditor, setShowRosterEditor] = useState(false);
  const [newRoll, setNewRoll] = useState('');
  const [newName, setNewName] = useState('');
  const [rosterError, setRosterError] = useState('');

  const handleAddStudent = (e) => {
    e.preventDefault();
    setRosterError('');

    const rollNum = Number(newRoll);
    if (!rollNum || rollNum <= 0) {
      setRosterError('Enter a valid positive roll number.');
      return;
    }
    if (!newName.trim()) {
      setRosterError('Enter student name.');
      return;
    }
    if (roster.some((s) => s.rollNumber === rollNum)) {
      setRosterError(`Roll No. ${rollNum} already exists.`);
      return;
    }

    const updated = [
      ...roster,
      {
        id: Date.now(),
        rollNumber: rollNum,
        name: newName.trim(),
        status: 'Pending',
      },
    ].sort((a, b) => a.rollNumber - b.rollNumber);

    onUpdateRoster(updated);
    setNewRoll('');
    setNewName('');
  };

  const handleRemoveStudent = (id) => {
    if (roster.length <= 1) {
      setRosterError('At least one student is required in the class list.');
      return;
    }
    const updated = roster.filter((s) => s.id !== id);
    onUpdateRoster(updated);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!className.trim()) {
      setError('Please enter the Class Name.');
      return;
    }
    if (!subjectName.trim()) {
      setError('Please enter the Subject Name.');
      return;
    }
    if (!attendanceDate) {
      setError('Please select an Attendance Date.');
      return;
    }
    if (!roster || roster.length === 0) {
      setError('Please add at least one student to the class list.');
      return;
    }

    setError('');
    onSubmit({
      className: className.trim(),
      subjectName: subjectName.trim(),
      attendanceDate,
      voiceEnabled,
    });
  };

  return (
    <form className="setup-form" onSubmit={handleFormSubmit} noValidate>
      {error && (
        <div className="form-error-banner" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="className" className="form-label">
          Class Name
        </label>
        <div className="input-wrapper">
          <Users size={18} className="input-icon" />
          <input
            id="className"
            type="text"
            className="form-input"
            placeholder="e.g., Grade 10-A"
            value={className}
            onChange={(e) => {
              setClassName(e.target.value);
              if (error) setError('');
            }}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="subjectName" className="form-label">
          Subject Name
        </label>
        <div className="input-wrapper">
          <BookOpen size={18} className="input-icon" />
          <input
            id="subjectName"
            type="text"
            className="form-input"
            placeholder="e.g., Mathematics"
            value={subjectName}
            onChange={(e) => {
              setSubjectName(e.target.value);
              if (error) setError('');
            }}
          />
        </div>
      </div>

      <div className="form-group date-form-group">
        <label htmlFor="attendanceDate" className="form-label">
          Attendance Date
        </label>
        <div className="input-wrapper">
          <Calendar size={18} className="input-icon" />
          <input
            id="attendanceDate"
            type="date"
            className="form-input"
            value={attendanceDate}
            onChange={(e) => setAttendanceDate(e.target.value)}
          />
        </div>
      </div>

      {/* Expandable Student Roster Management (replaces Roll Number Range) */}
      <div className="roster-box">
        <button
          type="button"
          className="roster-toggle-header"
          onClick={() => setShowRosterEditor((prev) => !prev)}
        >
          <div>
            <span className="roster-title">Student List ({roster.length} Students)</span>
            <span className="roster-sub">Names loaded automatically — tap to edit roster</span>
          </div>
          {showRosterEditor ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {showRosterEditor && (
          <div className="roster-editor-body">
            {rosterError && <p className="roster-error-text">{rosterError}</p>}

            <div className="roster-add-row">
              <input
                type="number"
                placeholder="Roll"
                className="roster-input roll-input"
                value={newRoll}
                onChange={(e) => setNewRoll(e.target.value)}
              />
              <input
                type="text"
                placeholder="Student Full Name"
                className="roster-input name-input"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <button
                type="button"
                className="roster-add-btn"
                onClick={handleAddStudent}
                title="Add Student"
              >
                <UserPlus size={16} />
              </button>
            </div>

            <div className="roster-mini-list">
              {roster.map((student) => (
                <div key={student.id} className="roster-mini-item">
                  <span>
                    <strong>#{student.rollNumber}</strong> — {student.name}
                  </span>
                  <button
                    type="button"
                    className="roster-del-btn"
                    onClick={() => handleRemoveStudent(student.id)}
                    aria-label={`Remove ${student.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Voice Roll Call Toggle */}
      <div className="toggle-row">
        <div className="toggle-info">
          <div className="toggle-title-wrap">
            <Volume2 size={18} className="toggle-icon" />
            <span className="toggle-title">Voice Roll Call Auto-Speak</span>
          </div>
          <p className="toggle-desc">Read out student names automatically</p>
        </div>

        <label className="switch" aria-label="Voice Roll Call Auto-Speak">
          <input
            type="checkbox"
            checked={voiceEnabled}
            onChange={(e) => setVoiceEnabled(e.target.checked)}
          />
          <span className="slider" />
        </label>
      </div>

      <button type="submit" className="start-attendance-btn">
        Start Attendance
      </button>
    </form>
  );
}