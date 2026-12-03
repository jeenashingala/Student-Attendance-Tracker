const ACTIVE_SESSION_KEY = 'sat_active_session_v1';
const HISTORY_SESSIONS_KEY = 'sat_history_sessions_v1';
const STUDENT_ROSTER_KEY = 'sat_student_roster_v1';

// Default initial roster (editable in Setup Screen without needing a roll range)
export const DEFAULT_STUDENTS = [
  { id: 1, rollNumber: 1, name: 'Aarav Patel', status: 'Pending' },
  { id: 2, rollNumber: 2, name: 'Diya Shah', status: 'Pending' },
  { id: 3, rollNumber: 3, name: 'Rohan Mehta', status: 'Pending' },
  { id: 4, rollNumber: 4, name: 'Ananya Sharma', status: 'Pending' },
  { id: 5, rollNumber: 5, name: 'Kabir Joshi', status: 'Pending' },
  { id: 6, rollNumber: 6, name: 'Priya Desai', status: 'Pending' },
  { id: 7, rollNumber: 7, name: 'Vivaan Trivedi', status: 'Pending' },
  { id: 8, rollNumber: 8, name: 'Sanya Verma', status: 'Pending' },
  { id: 9, rollNumber: 9, name: 'Amit Kumar', status: 'Pending' },
  { id: 10, rollNumber: 10, name: 'Neha Nair', status: 'Pending' },
  { id: 11, rollNumber: 11, name: 'Yash Parmar', status: 'Pending' },
  { id: 12, rollNumber: 12, name: 'Ishita Gohil', status: 'Pending' },
];

export function getSavedRoster() {
  try {
    const raw = localStorage.getItem(STUDENT_ROSTER_KEY);
    if (!raw) {
      localStorage.setItem(STUDENT_ROSTER_KEY, JSON.stringify(DEFAULT_STUDENTS));
      return DEFAULT_STUDENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_STUDENTS;
  } catch {
    return DEFAULT_STUDENTS;
  }
}

export function saveRoster(students) {
  const cleanRoster = students.map((s, idx) => ({
    id: s.id || idx + 1,
    rollNumber: Number(s.rollNumber),
    name: s.name.trim(),
    status: 'Pending',
  }));
  localStorage.setItem(STUDENT_ROSTER_KEY, JSON.stringify(cleanRoster));
  return cleanRoster;
}

export function calculateCounts(studentRecords) {
  let presentCount = 0;
  let absentCount = 0;
  let pendingCount = 0;

  studentRecords.forEach((student) => {
    if (student.status === 'Present') presentCount += 1;
    else if (student.status === 'Absent') absentCount += 1;
    else pendingCount += 1;
  });

  return {
    totalStudents: studentRecords.length,
    presentCount,
    absentCount,
    pendingCount,
  };
}

export function saveActiveSession(sessionData) {
  if (!sessionData) {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
    return;
  }
  const counts = calculateCounts(sessionData.studentRecords || []);
  const payload = {
    ...sessionData,
    ...counts,
  };
  localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(payload));
}

export function getActiveSession() {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveCompletedSession(sessionData) {
  try {
    const counts = calculateCounts(sessionData.studentRecords || []);
    const finalizedSession = {
      ...sessionData,
      ...counts,
      sessionStatus: 'Completed',
      completedAt: new Date().toISOString(),
    };

    const existingRaw = localStorage.getItem(HISTORY_SESSIONS_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    const filtered = existing.filter((s) => s.sessionId !== finalizedSession.sessionId);
    const updated = [finalizedSession, ...filtered];

    localStorage.setItem(HISTORY_SESSIONS_KEY, JSON.stringify(updated));
    saveActiveSession(finalizedSession);
    return finalizedSession;
  } catch (error) {
    console.error('Failed to save completed session:', error);
    return sessionData;
  }
}

export function getHistorySessions() {
  try {
    const raw = localStorage.getItem(HISTORY_SESSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}