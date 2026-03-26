import React from 'react';
import { getLevelName } from '../store/gameState';

interface MechanixWidgetProps {
  level: number;
  name: string;
  signature: string;
  color: string;
  large?: boolean;
}

const levelEmojis: Record<number, string> = {
  1: '🤖',
  2: '🦾',
  3: '⚡🤖',
  4: '🏆🤖',
  5: '💎🤖',
  6: '✨🌟🤖🌟✨',
};

const levelColors: Record<number, string> = {
  1: '#808080',
  2: '#cd7f32',
  3: '#c0c0c0',
  4: '#ffd700',
  5: '#00d4ff',
  6: '#ff00ff',
};

const levelDescriptions: Record<number, string> = {
  1: 'Mode Proto — Système initialisé',
  2: 'Mode Scout — Exploration en cours',
  3: 'Mode Runner — Vitesse maximale',
  4: 'Mode Striker — Frappe décisive',
  5: 'Mode Omega — Puissance ultime',
  6: 'MODE OVERDRIVE — Transformation complète!',
};

export function MechanixWidget({ level, name, signature, color, large = false }: MechanixWidgetProps) {
  const emoji = levelEmojis[level] || levelEmojis[1];
  const levelColor = color || levelColors[level] || levelColors[1];
  const levelName = getLevelName(level);
  const description = levelDescriptions[level] || levelDescriptions[1];

  if (large) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <div
          className="animate-robot-idle"
          style={{
            fontSize: '6rem',
            filter: `drop-shadow(0 0 20px ${levelColor})`,
            marginBottom: '1rem',
          }}
        >
          {emoji}
        </div>
        <div style={{ fontSize: '1.6rem', fontWeight: 900, color: levelColor, marginBottom: '0.25rem' }}>
          {name}
        </div>
        <div className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
          Niveau {level} — {levelName}
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
          {description}
        </div>
        {signature && (
          <div style={{
            fontStyle: 'italic',
            color: levelColor,
            fontSize: '1rem',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '8px',
            padding: '0.75rem 1.25rem',
            border: `1px solid ${levelColor}40`,
          }}>
            "{signature}"
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <div
        className="animate-robot-idle"
        style={{
          fontSize: '2rem',
          filter: `drop-shadow(0 0 8px ${levelColor})`,
        }}
      >
        {emoji}
      </div>
      <div>
        <div style={{ fontWeight: 700, color: levelColor, fontSize: '0.9rem' }}>{name}</div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Niv.{level} {levelName}</div>
        {signature && (
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            "{signature.slice(0, 30)}{signature.length > 30 ? '...' : ''}"
          </div>
        )}
      </div>
    </div>
  );
}
