import * as XLSX from 'xlsx';

export function formatRollList(students, statusFilter) {
  const filtered = students
    .filter((s) => s.status === statusFilter)
    .sort((a, b) => a.rollNumber - b.rollNumber);

  if (filtered.length === 0) return 'None';
  return filtered.map((s) => String(s.rollNumber).padStart(2, '0')).join(', ');
}

export function buildWhatsAppMessage(session) {
  const {
    className,
    subjectName,
    attendanceDate,
    totalStudents,
    presentCount,
    absentCount,
    studentRecords,
  } = session;

  const presentRolls = formatRollList(studentRecords, 'Present');
  const absentRolls = formatRollList(studentRecords, 'Absent');

  return [
    `*Attendance Report*`,
    `Class: ${className}`,
    `Subject: ${subjectName}`,
    `Date: ${attendanceDate}`,
    ``,
    `Total Students: ${totalStudents}`,
    `Present: ${presentCount}`,
    `Absent: ${absentCount}`,
    ``,
    `Present Roll Nos: ${presentRolls}`,
    `Absent Roll Nos: ${absentRolls}`,
  ].join('\n');
}

export function shareOnWhatsApp(session) {
  const message = buildWhatsAppMessage(session);
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
}

export function exportAttendanceToExcel(session) {
  const {
    className,
    subjectName,
    attendanceDate,
    studentRecords,
  } = session;

  // Include ALL students in the Excel sheet
  const rows = [...studentRecords]
    .sort((a, b) => a.rollNumber - b.rollNumber)
    .map((student) => ({
      'Roll Number': student.rollNumber,
      'Student Name': student.name,
      'Class Name': className,
      'Subject Name': subjectName,
      'Attendance Date': attendanceDate,
      'Attendance Status': student.status,
    }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 14 },
    { wch: 24 },
    { wch: 18 },
    { wch: 20 },
    { wch: 18 },
    { wch: 18 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance');

  const safeClassName = className.trim().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_-]/g, '');
  const fileName = `Attendance_${safeClassName || 'Class'}_${attendanceDate}.xlsx`;

  XLSX.writeFile(workbook, fileName);
}