import React from 'react';
import { getNextMilestone } from '../store/gameState';

interface RingCounterProps {
  rings: number;
  totalRingsEarned: number;
  compact?: boolean;
}

export function RingCounter({ rings, totalRingsEarned, compact = false }: RingCounterProps) {
  const milestone = getNextMilestone(totalRingsEarned);
  const prevMilestone = getPrevMilestone(totalRingsEarned);
  const progress = Math.min(100, ((totalRingsEarned - prevMilestone) / (milestone.rings - prevMilestone)) * 100);

  if (compact) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <span style={{ fontSize: '1.2rem' }} className="animate-ring-spin">💍</span>
        <span style={{ color: 'var(--color-secondary)', fontWeight: 900, fontSize: '1.1rem' }}>{rings}</span>
      </div>
    );
  }

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '2rem' }} className="animate-ring-spin">💍</span>
        <span style={{
          fontSize: '2.5rem',
          fontWeight: 900,
          color: 'var(--color-secondary)',
          textShadow: '0 0 15px rgba(255,215,0,0.5)',
        }}>
          {rings}
        </span>
      </div>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
        Total: {totalRingsEarned} Rings
      </div>
      <div className="progress-bar" style={{ marginBottom: '0.35rem' }}>
        <div
          className="progress-fill"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--color-secondary), var(--color-primary))',
          }}
        />
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        {milestone.rings - totalRingsEarned > 0
          ? `${milestone.rings - totalRingsEarned} Rings pour débloquer: ${milestone.label}`
          : `Niveau max atteint! 🏆`}
      </div>
    </div>
  );
}

function getPrevMilestone(totalRings: number): number {
  if (totalRings >= 2000) return 1000;
  if (totalRings >= 1000) return 500;
  if (totalRings >= 500) return 200;
  if (totalRings >= 200) return 75;
  if (totalRings >= 75) return 0;
  return 0;
}
