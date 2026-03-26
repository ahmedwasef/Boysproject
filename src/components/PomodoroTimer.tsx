import React, { useState, useEffect, useRef } from 'react';

interface PomodoroTimerProps {
  onComplete: (rings: number) => void;
  onPomodoroCount?: (count: number) => void;
  todayPomodoros: number;
}

type Phase = 'work' | 'break' | 'longbreak';

const WORK_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;
const LONG_BREAK_SECONDS = 20 * 60;

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function PomodoroTimer({ onComplete, todayPomodoros }: PomodoroTimerProps) {
  const [phase, setPhase] = useState<Phase>('work');
  const [seconds, setSeconds] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [flash, setFlash] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSeconds = phase === 'work' ? WORK_SECONDS : phase === 'break' ? BREAK_SECONDS : LONG_BREAK_SECONDS;
  const progress = ((totalSeconds - seconds) / totalSeconds) * 100;
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            handlePhaseEnd();
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, phase]);

  function handlePhaseEnd() {
    setRunning(false);
    setFlash(true);
    setTimeout(() => setFlash(false), 1000);

    if (phase === 'work') {
      const newCompleted = completed + 1;
      setCompleted(newCompleted);
      onComplete(5);
      if (newCompleted % 4 === 0) {
        setPhase('longbreak');
        setSeconds(LONG_BREAK_SECONDS);
      } else {
        setPhase('break');
        setSeconds(BREAK_SECONDS);
      }
    } else {
      setPhase('work');
      setSeconds(WORK_SECONDS);
    }
  }

  function handleStart() { setRunning(true); }
  function handlePause() { setRunning(false); }
  function handleReset() {
    setRunning(false);
    setSeconds(phase === 'work' ? WORK_SECONDS : phase === 'break' ? BREAK_SECONDS : LONG_BREAK_SECONDS);
  }

  const phaseLabel = phase === 'work' ? '⚽ Mi-temps (25 min)' : phase === 'break' ? '🧃 Vestiaires (5 min)' : '🛋️ Grande Pause (20 min)';
  const phaseColor = phase === 'work' ? 'var(--color-primary)' : phase === 'break' ? 'var(--color-success)' : 'var(--color-robot)';

  return (
    <div
      className="card"
      style={{
        textAlign: 'center',
        background: flash ? 'rgba(0,255,136,0.1)' : 'var(--bg-card)',
        transition: 'background 0.3s',
      }}
    >
      <h3 style={{ color: phaseColor, marginBottom: '1rem', fontWeight: 700 }}>
        ⏱️ Minuterie Pomodoro
      </h3>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
        {phaseLabel}
      </div>

      {/* SVG circular timer */}
      <div style={{ position: 'relative', width: '130px', height: '130px', margin: '0 auto 1.25rem' }}>
        <svg width="130" height="130" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="65" cy="65" r="54" fill="none" stroke="var(--bg-border)" strokeWidth="10" />
          <circle
            cx="65" cy="65" r="54"
            fill="none"
            stroke={phaseColor}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: phaseColor, fontVariantNumeric: 'tabular-nums' }}>
            {formatTime(seconds)}
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            Session {completed + 1}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {!running ? (
          <button className="btn-primary" onClick={handleStart} style={{ padding: '0.5rem 1.25rem' }}>
            ▶ Démarrer
          </button>
        ) : (
          <button className="btn-ghost" onClick={handlePause} style={{ padding: '0.5rem 1.25rem' }}>
            ⏸ Pause
          </button>
        )}
        <button className="btn-ghost" onClick={handleReset} style={{ padding: '0.5rem 1.25rem' }}>
          ↺ Reset
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: i < completed % 4 ? phaseColor : 'var(--bg-border)',
              transition: 'background 0.3s',
            }}
          />
        ))}
      </div>

      <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        +5 Rings par mi-temps · Aujourd'hui: {todayPomodoros} session{todayPomodoros !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
