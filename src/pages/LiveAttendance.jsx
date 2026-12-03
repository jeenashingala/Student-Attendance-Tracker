import { useState, useEffect, useRef, useCallback } from 'react';
import { CalendarCheck, AlertTriangle } from 'lucide-react';
import Header from '../components/Header';
import CurrentStudent from '../components/CurrentStudent';
import AttendanceStats from '../components/AttendanceStats';
import AttendanceAction from '../components/AttendanceAction';
import StudentList from '../components/StudentList';
import AttendanceFooter from '../components/AttendanceFooter';
import { calculateCounts } from '../utils/storage';
import './LiveAttendance.css';

export default function LiveAttendance({
  session,
  onUpdateSession,
  onBackToSetup,
  onFinalizeSession,
}) {
  const { className, subjectName, attendanceDate, voiceEnabled, studentRecords } = session;

  // Determine initial current student (first Pending, or first student if none pending)
  const getInitialStudentId = () => {
    const firstPending = studentRecords.find((s) => s.status === 'Pending');
    return firstPending ? firstPending.id : studentRecords[0]?.id || null;
  };

  const [currentStudentId, setCurrentStudentId] = useState(getInitialStudentId);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showPendingDialog, setShowPendingDialog] = useState(false);
  const lastSpokenStudentIdRef = useRef(null);

  const currentStudent =
    studentRecords.find((s) => s.id === currentStudentId) || null;

  const counts = calculateCounts(studentRecords);

  // Stop any ongoing speech safely
  const stopSpeech = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  // Speak a student's roll number and name
  const speakStudent = useCallback(
    (student) => {
      if (!student || !('speechSynthesis' in window)) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(
        `Roll number ${student.rollNumber}, ${student.name}`
      );
      utterance.rate = 0.98;
      utterance.pitch = 1.0;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    []
  );

  // Auto-speak whenever currentStudent changes and voiceEnabled is ON
  useEffect(() => {
    if (!voiceEnabled || !currentStudent) {
      stopSpeech();
      return;
    }

    if (lastSpokenStudentIdRef.current !== currentStudent.id) {
      lastSpokenStudentIdRef.current = currentStudent.id;
      speakStudent(currentStudent);
    }
  }, [currentStudent, voiceEnabled, speakStudent, stopSpeech]);

  // Cleanup speech when leaving screen
  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  // Find next pending student after marking the current one
  const findNextPendingStudent = (updatedRecords, currentId) => {
    const currentIndex = updatedRecords.findIndex((s) => s.id === currentId);

    // Look forward first
    for (let i = currentIndex + 1; i < updatedRecords.length; i += 1) {
      if (updatedRecords[i].status === 'Pending') {
        return updatedRecords[i].id;
      }
    }
    // Wrap around from beginning
    for (let i = 0; i < currentIndex; i += 1) {
      if (updatedRecords[i].status === 'Pending') {
        return updatedRecords[i].id;
      }
    }
    return null;
  };

  const handleMarkAttendance = (status) => {
    if (!currentStudent) return;

    const updatedRecords = studentRecords.map((student) =>
      student.id === currentStudent.id ? { ...student, status } : student
    );

    const nextPendingId = findNextPendingStudent(updatedRecords, currentStudent.id);

    onUpdateSession({
      ...session,
      studentRecords: updatedRecords,
    });

    if (nextPendingId) {
      setCurrentStudentId(nextPendingId);
    } else {
      stopSpeech();
      setCurrentStudentId(null);
    }
  };

  // Manual toggle from the student list (Pending -> Present -> Absent -> Pending)
  const handleCycleStudentStatus = (studentId) => {
    const statusOrder = ['Pending', 'Present', 'Absent'];
    const updatedRecords = studentRecords.map((student) => {
      if (student.id !== studentId) return student;
      const nextIdx = (statusOrder.indexOf(student.status) + 1) % statusOrder.length;
      return { ...student, status: statusOrder[nextIdx] };
    });

    onUpdateSession({
      ...session,
      studentRecords: updatedRecords,
    });
  };

  const handleSelectStudent = (studentId) => {
    lastSpokenStudentIdRef.current = null; // Allow speaking selected student
    setCurrentStudentId(studentId);
  };

  const handleToggleVoice = () => {
    const nextVoiceState = !voiceEnabled;
    if (!nextVoiceState) {
      stopSpeech();
    } else if (currentStudent) {
      speakStudent(currentStudent);
    }
    onUpdateSession({
      ...session,
      voiceEnabled: nextVoiceState,
    });
  };

  const handleEndSessionClick = () => {
    stopSpeech();
    if (counts.pendingCount > 0) {
      setShowPendingDialog(true);
    } else {
      onFinalizeSession(session);
    }
  };

  const handleMarkRemainingAbsentAndFinish = () => {
    const finalizedRecords = studentRecords.map((student) =>
      student.status === 'Pending' ? { ...student, status: 'Absent' } : student
    );
    setShowPendingDialog(false);
    onFinalizeSession({
      ...session,
      studentRecords: finalizedRecords,
    });
  };

  return (
    <div className="live-page-container">
      <div className="live-dashboard-shell">
        <Header
          title={className}
          subtitle={`${subjectName} • ${attendanceDate}`}
          onBack={() => {
            stopSpeech();
            onBackToSetup();
          }}
          rightAction={
            <button
              type="button"
              className="end-session-btn"
              onClick={handleEndSessionClick}
            >
              <CalendarCheck size={16} />
              <span>End Session</span>
            </button>
          }
        />

        <main className="live-main-content">
          <CurrentStudent
            student={currentStudent}
            isSpeaking={isSpeaking}
            voiceEnabled={voiceEnabled}
            onRepeatSpeech={() => currentStudent && speakStudent(currentStudent)}
            onToggleVoice={handleToggleVoice}
          />

          <AttendanceStats
            layout="compact"
            present={counts.presentCount}
            absent={counts.absentCount}
            pending={counts.pendingCount}
          />

          <AttendanceAction
            disabled={!currentStudent}
            onMarkPresent={() => handleMarkAttendance('Present')}
            onMarkAbsent={() => handleMarkAttendance('Absent')}
          />

          <StudentList
            students={studentRecords}
            currentStudentId={currentStudentId}
            onSelectStudent={handleSelectStudent}
            onCycleStatus={handleCycleStudentStatus}
          />
        </main>

        <AttendanceFooter
          total={counts.totalStudents}
          present={counts.presentCount}
          absent={counts.absentCount}
          pending={counts.pendingCount}
          students={studentRecords}
        />
      </div>

      {/* Confirmation Dialog if Pending Students Exist */}
      {showPendingDialog && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="confirm-dialog-card">
            <div className="dialog-icon-wrap">
              <AlertTriangle size={28} />
            </div>
            <h3>Pending Students Remaining</h3>
            <p>
              <strong>{counts.pendingCount}</strong>{' '}
              {counts.pendingCount === 1 ? 'student is' : 'students are'} still marked as{' '}
              <strong>Pending</strong>. Would you like to mark the remaining students as{' '}
              <strong>Absent</strong> and finish the session?
            </p>
            <div className="dialog-actions">
              <button
                type="button"
                className="dialog-btn secondary"
                onClick={() => setShowPendingDialog(false)}
              >
                Return to Marking
              </button>
              <button
                type="button"
                className="dialog-btn primary"
                onClick={handleMarkRemainingAbsentAndFinish}
              >
                Mark Absent &amp; End
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}