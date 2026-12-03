import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import StudentCard from './StudentCard';
import './StudentList.css';

export default function StudentList({
  students,
  currentStudentId,
  onSelectStudent,
  onCycleStatus,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter((student) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      student.name.toLowerCase().includes(q) ||
      String(student.rollNumber).includes(q)
    );
  });

  return (
    <section className="student-list-section">
      <div className="student-search-bar">
        <Search size={17} className="search-bar-icon" />
        <input
          type="text"
          className="student-search-input"
          placeholder="Search student by name or roll number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="student-list-scroll">
        {filteredStudents.length === 0 ? (
          <div className="empty-search-state">
            No students match &ldquo;{searchQuery}&rdquo;
          </div>
        ) : (
          filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isCurrent={student.id === currentStudentId}
              onSelectStudent={onSelectStudent}
              onCycleStatus={onCycleStatus}
            />
          ))
        )}
      </div>
    </section>
  );
}