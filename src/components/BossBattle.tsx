import React, { useState } from 'react';

interface Boss {
  id: string;
  name: string;
  description: string;
  emoji: string;
  tasks: string[];
  rings: number;
}

interface BossBattleProps {
  boss: Boss;
  progress: number;
  defeated: boolean;
  onTaskComplete: (bossId: string, taskIndex: number) => void;
  onDefeat: (bossId: string, rings: number) => void;
}

export function BossBattle({ boss, progress, defeated, onTaskComplete, onDefeat }: BossBattleProps) {
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);

  const handleTask = (index: number) => {
    if (completedTasks.includes(index) || defeated) return;
    const newCompleted = [...completedTasks, index];
    setCompletedTasks(newCompleted);
    onTaskComplete(boss.id, index);

    if (newCompleted.length === boss.tasks.length) {
      setTimeout(() => onDefeat(boss.id, boss.rings), 500);
    }
  };

  const hpPercent = defeated ? 0 : Math.max(0, 100 - (completedTasks.length / boss.tasks.length) * 100);

  return (
    <div
      className="card"
      style={{
        border: defeated
          ? '2px solid var(--color-success)'
          : '2px solid var(--color-danger)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: defeated
          ? 'radial-gradient(circle at center, rgba(0,255,136,0.05), transparent)'
          : 'radial-gradient(circle at center, rgba(255,68,102,0.05), transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Boss header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ fontSize: '3rem' }}>{boss.emoji}</div>
          <div>
            <div style={{
              fontWeight: 900,
              fontSize: '1.2rem',
              color: defeated ? 'var(--color-success)' : 'var(--color-danger)',
            }}>
              {defeated ? '✅ ' : ''}{boss.name}
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{boss.description}</div>
          </div>
          <div style={{
            marginLeft: 'auto',
            background: 'rgba(255,68,102,0.2)',
            border: '1px solid var(--color-danger)',
            borderRadius: '8px',
            padding: '0.25rem 0.75rem',
            color: 'var(--color-secondary)',
            fontWeight: 900,
            fontSize: '0.9rem',
          }}>
            +{boss.rings} 💍
          </div>
        </div>

        {/* HP bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
            <span>Points de vie du Boss</span>
            <span>{Math.round(hpPercent)}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${hpPercent}%`,
                background: hpPercent > 60
                  ? 'var(--color-danger)'
                  : hpPercent > 30
                  ? 'var(--color-secondary)'
                  : 'var(--color-success)',
                transition: 'width 0.5s ease',
              }}
            />
          </div>
        </div>

        {/* Tasks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {boss.tasks.map((task, i) => {
            const done = completedTasks.includes(i) || defeated;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  background: done ? 'rgba(0,255,136,0.1)' : 'rgba(255,68,102,0.05)',
                  borderRadius: '8px',
                  border: `1px solid ${done ? 'var(--color-success)' : 'var(--bg-border)'}`,
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: done ? 'var(--color-success)' : 'var(--bg-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  flexShrink: 0,
                }}>
                  {done ? '✓' : i + 1}
                </div>
                <div style={{ flex: 1, fontSize: '0.9rem', color: done ? 'var(--color-success)' : 'var(--text-primary)' }}>
                  {task}
                </div>
                {!done && !defeated && (
                  <button
                    className="btn-danger"
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={() => handleTask(i)}
                  >
                    Attaquer!
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {defeated && (
          <div style={{
            marginTop: '1rem',
            textAlign: 'center',
            padding: '1rem',
            background: 'rgba(0,255,136,0.1)',
            borderRadius: '8px',
            color: 'var(--color-success)',
            fontWeight: 700,
          }}>
            🏆 BOSS VAINCU! +{boss.rings} Rings récoltés!
          </div>
        )}
      </div>
    </div>
  );
}
