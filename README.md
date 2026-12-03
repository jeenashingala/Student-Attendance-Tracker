# Student Attendance Tracker

A responsive, three-screen Student Attendance Tracker built with React.js, Vite, plain CSS, SheetJS (`xlsx`), Lucide React, LocalStorage, and the browser SpeechSynthesis API.

## Features
- **Screen 1 – Setup Attendance:** Enter Class Name, Subject Name, Date, manage the student roster directly (no manual roll range required), and toggle Voice Roll Call Auto-Speak.
- **Screen 2 – Live Attendance:** Dark navy dashboard with automatic Text-to-Speech student announcements, animated sound-wave indicator, Present/Absent buttons, live counters, searchable student list, manual status toggling, and pending student confirmation on session end.
- **Screen 3 – Attendance Summary:** Dynamic statistics cards, color-coded Present and Absent roll number chips with 1-click clipboard copy, formatted WhatsApp sharing, and `.xlsx` Excel export.

## Run Locally
```bash
npm install
npm run dev