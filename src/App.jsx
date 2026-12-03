import React, { useState, useEffect } from 'react';
import SetupAttendance from './pages/SetupAttendance';
import LiveAttendance from './pages/LiveAttendance';
import AttendanceSummary from './pages/AttendanceSummary';
import {
  getSavedRoster,
  saveRoster,
  getActiveSession,
  saveActiveSession,
  saveCompletedSession,
  getHistorySessions,
  calculateCounts,
} from './utils/storage';
import './App.css';

export default function App() {
  const [roster, setRoster] = useState(() => getSavedRoster());
  const [session, setSession] = useState(() => getActiveSession());
  const [currentScreen, setCurrentScreen] = useState(() => {
    const saved = getActiveSession();
    if (!saved) return 'setup';
    return saved.sessionStatus === 'Completed' ? 'summary' : 'live';
  });

  const [historySessions, setHistorySessions] = useState(() => getHistorySessions());

  // Persist session changes automatically to LocalStorage
  useEffect(() => {
    if (session) {
      saveActiveSession(session);
    }
  }, [session]);

  const handleUpdateRoster = (updatedRoster) => {
    const saved = saveRoster(updatedRoster);
    setRoster(saved);
  };

  const handleStartAttendance = ({
    className,
    subjectName,
    attendanceDate,
    voiceEnabled,
  }) => {
    const freshRecords = roster.map((student) => ({
      id: student.id,
      rollNumber: student.rollNumber,
      name: student.name,
      status: 'Pending',
    }));

    const counts = calculateCounts(freshRecords);

    const newSession = {
      sessionId: `session_${Date.now()}`,
      className,
      subjectName,
      attendanceDate,
      voiceEnabled,
      studentRecords: freshRecords,
      ...counts,
      sessionStatus: 'In Progress',
    };

    setSession(newSession);
    saveActiveSession(newSession);
    setCurrentScreen('live');
  };

  const handleUpdateSession = (updatedSession) => {
    const counts = calculateCounts(updatedSession.studentRecords);
    setSession({
      ...updatedSession,
      ...counts,
    });
  };

  const handleFinalizeSession = (finalSessionData) => {
    const savedCompleted = saveCompletedSession(finalSessionData);
    setSession(savedCompleted);
    setHistorySessions(getHistorySessions());
    setCurrentScreen('summary');
  };

  const handleStartNewSession = () => {
    saveActiveSession(null);
    setSession(null);
    setCurrentScreen('setup');
  };

  return (
    <div className="app-root">
      {currentScreen === 'setup' && (
        <SetupAttendance
          initialValues={
            session || {
              className: '',
              subjectName: '',
              attendanceDate: new Date().toISOString().split('T')[0],
              voiceEnabled: true,
            }
          }
          roster={roster}
          onUpdateRoster={handleUpdateRoster}
          onStartAttendance={handleStartAttendance}
          lastCompletedSession={historySessions[0] || null}
          onOpenLastSummary={() => {
            if (historySessions[0]) {
              setSession(historySessions[0]);
              setCurrentScreen('summary');
            }
          }}
        />
      )}

      {currentScreen === 'live' && session && (
        <LiveAttendance
          session={session}
          onUpdateSession={handleUpdateSession}
          onBackToSetup={() => setCurrentScreen('setup')}
          onFinalizeSession={handleFinalizeSession}
        />
      )}

      {currentScreen === 'summary' && session && (
        <AttendanceSummary
          session={session}
          onBackToLive={() => setCurrentScreen('live')}
          onStartNewSession={handleStartNewSession}
        />
      )}
    </div>
  );
}