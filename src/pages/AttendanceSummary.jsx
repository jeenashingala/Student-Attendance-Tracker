import { useState } from 'react';
import { Copy, Check, MessageCircle, FileSpreadsheet, RotateCcw } from 'lucide-react';
import Header from '../components/Header';
import AttendanceStats from '../components/AttendanceStats';
import { calculateCounts } from '../utils/storage';
import {
  formatRollList,
  shareOnWhatsApp,
  exportAttendanceToExcel,
} from '../utils/exportUtils';
import './AttendanceSummary.css';

export default function AttendanceSummary({
  session,
  onBackToLive,
  onStartNewSession,
}) {
  const [toastMessage, setToastMessage] = useState('');
  const [copiedType, setCopiedType] = useState('');

  const { className, subjectName, attendanceDate, studentRecords } = session;
  const counts = calculateCounts(studentRecords);

  const presentStudents = [...studentRecords]
    .filter((s) => s.status === 'Present')
    .sort((a, b) => a.rollNumber - b.rollNumber);

  const absentStudents = [...studentRecords]
    .filter((s) => s.status === 'Absent')
    .sort((a, b) => a.rollNumber - b.rollNumber);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  const handleCopyList = async (type) => {
    const rollText = formatRollList(studentRecords, type);
    if (rollText === 'None') {
      showToast(`No ${type.toLowerCase()} roll numbers to copy.`);
      return;
    }

    try {
      await navigator.clipboard.writeText(rollText);
      setCopiedType(type);
      showToast(`${type} roll numbers copied to clipboard!`);
      setTimeout(() => setCopiedType(''), 2000);
    } catch {
      showToast('Could not access clipboard.');
    }
  };

  return (
    <div className="summary-page-container">
      <div className="summary-shell">
        <Header
          title="Attendance Summary"
          subtitle={`${className} (${subjectName}) • ${attendanceDate}`}
          onBack={onBackToLive}
          rightAction={
            <button
              type="button"
              className="new-session-icon-btn"
              onClick={onStartNewSession}
              title="Start New Attendance"
            >
              <RotateCcw size={18} />
            </button>
          }
        />

        {toastMessage && (
          <div className="copy-toast-banner" role="status">
            <Check size={16} />
            <span>{toastMessage}</span>
          </div>
        )}

        <main className="summary-content">
          <div className="summary-celebration" role="status">
            <span aria-hidden="true">🎉</span>
            <span>Session complete — here’s your attendance at a glance.</span>
          </div>

          <AttendanceStats
            total={counts.totalStudents}
            present={counts.presentCount}
            absent={counts.absentCount}
          />

          {/* Present Students Card */}
          <section className="summary-list-card">
            <div className="summary-card-top">
              <div>
                <h2 className="summary-section-heading">Present Students</h2>
                <p className="summary-sub-count green">
                  Present Roll Numbers ({counts.presentCount})
                </p>
              </div>
              <button
                type="button"
                className="copy-list-btn green"
                onClick={() => handleCopyList('Present')}
              >
                {copiedType === 'Present' ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedType === 'Present' ? 'Copied' : 'Copy List'}</span>
              </button>
            </div>

            <div className="roll-chips-grid">
              {presentStudents.length === 0 ? (
                <p className="empty-roll-note">No students marked present.</p>
              ) : (
                presentStudents.map((student) => (
                  <span
                    key={student.id}
                    className="roll-chip green"
                    title={student.name}
                  >
                    {String(student.rollNumber).padStart(2, '0')}
                  </span>
                ))
              )}
            </div>
          </section>

          {/* Absent Students Card */}
          <section className="summary-list-card">
            <div className="summary-card-top">
              <div>
                <h2 className="summary-section-heading">Absent Students</h2>
                <p className="summary-sub-count red">
                  Absent Roll Numbers ({counts.absentCount})
                </p>
              </div>
              <button
                type="button"
                className="copy-list-btn red"
                onClick={() => handleCopyList('Absent')}
              >
                {copiedType === 'Absent' ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedType === 'Absent' ? 'Copied' : 'Copy List'}</span>
              </button>
            </div>

            <div className="roll-chips-grid">
              {absentStudents.length === 0 ? (
                <p className="empty-roll-note">Zero absentees — 100% attendance!</p>
              ) : (
                absentStudents.map((student) => (
                  <span
                    key={student.id}
                    className="roll-chip red"
                    title={student.name}
                  >
                    {String(student.rollNumber).padStart(2, '0')}
                  </span>
                ))
              )}
            </div>
          </section>

          {/* Bottom Action Buttons */}
          <div className="summary-export-actions">
            <button
              type="button"
              className="export-btn whatsapp-btn"
              onClick={() => shareOnWhatsApp(session)}
            >
              <MessageCircle size={19} />
              <span>Share on WhatsApp</span>
            </button>

            <button
              type="button"
              className="export-btn excel-btn"
              onClick={() => exportAttendanceToExcel(session)}
            >
              <FileSpreadsheet size={19} />
              <span>Export to Excel</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}