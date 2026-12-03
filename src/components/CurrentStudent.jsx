import React from 'react';
import { Volume2, VolumeX, CheckCircle2 } from 'lucide-react';
import './CurrentStudent.css';

export default function CurrentStudent({
  student,
  isSpeaking,
  voiceEnabled,
  onRepeatSpeech,
  onToggleVoice,
}) {
  if (!student) {
    return (
      <div className="current-student-card completed-card">
        <CheckCircle2 size={36} className="completed-icon" />
        <h2 className="current-roll">All Students Marked</h2>
        <p className="current-name">Click &ldquo;End Session&rdquo; to view summary</p>
      </div>
    );
  }

  const formattedRoll = String(student.rollNumber).padStart(2, '0');

  return (
    <div className={`current-student-card ${isSpeaking ? 'speaking-glow' : ''}`}>
      <div className="voice-mode-badge">
        <button
          type="button"
          className={`voice-pill-btn ${voiceEnabled ? 'active' : 'muted'}`}
          onClick={onToggleVoice}
          title={voiceEnabled ? 'Mute Auto-Speak' : 'Enable Auto-Speak'}
        >
          {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          <span>{voiceEnabled ? 'Auto-Speak ON' : 'Auto-Speak OFF'}</span>
        </button>
      </div>

      <h2 className="current-roll">Roll No: {formattedRoll}</h2>
      <p className="current-name">{student.name}</p>

      <div className="soundwave-controls">
        <div className={`wave-bars left ${isSpeaking ? 'animating' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <button
          type="button"
          className={`speaker-trigger-btn ${isSpeaking ? 'active' : ''}`}
          onClick={onRepeatSpeech}
          aria-label={`Speak ${student.name}`}
          title="Repeat student name"
        >
          <Volume2 size={24} />
        </button>

        <div className={`wave-bars right ${isSpeaking ? 'animating' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}