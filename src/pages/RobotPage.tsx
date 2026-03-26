import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { getLevelName, getNextMilestone } from '../store/gameState';
import { encouragements, tips, repairs } from '../utils/mechanixMessages';

const levelEmojis: Record<number, string[]> = {
  1: ['🤖'],
  2: ['🦾', '🤖'],
  3: ['⚡', '🤖', '⚡'],
  4: ['🏆', '🤖', '🏆'],
  5: ['💎', '🤖', '💎'],
  6: ['✨', '🌟', '🤖', '🌟', '✨'],
};

const levelColors: Record<number, string> = {
  1: '#808080',
  2: '#cd7f32',
  3: '#c0c0c0',
  4: '#ffd700',
  5: '#00d4ff',
  6: '#ff00ff',
};

const levelRequirements: Record<number, number> = {
  1: 0, 2: 75, 3: 200, 4: 500, 5: 1000, 6: 2000,
};

const equipmentIcons: Record<string, { icon: string; name: string }> = {
  scanner: { icon: '📡', name: 'Scanner holographique' },
  booster: { icon: '🚀', name: 'Booster de vitesse' },
  shield: { icon: '🛡️', name: 'Bouclier anti-perte' },
  lens: { icon: '🔬', name: 'Loupe académique' },
};

export function RobotPage() {
  const { state, setState } = useContext(AppContext);
  const [activeMsg, setActiveMsg] = useState('');
  const [msgType, setMsgType] = useState('');
  const [msgLog, setMsgLog] = useState<Array<{ text: string; type: string; time: string }>>([]);

  const robot = state.robot;
  const levelColor = robot.color || levelColors[robot.level] || '#808080';
  const levelName = getLevelName(robot.level);
  const milestone = getNextMilestone(state.totalRingsEarned);
  const emojis = levelEmojis[robot.level] || levelEmojis[1];

  function addMsg(text: string, type: string) {
    setActiveMsg(text);
    setMsgType(type);
    setMsgLog((prev) => [
      { text, type, time: new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' }) },
      ...prev.slice(0, 4),
    ]);
  }

  function handleAnalyse() {
    const avgForm = Object.values(state.soccer.players).reduce((a, b) => a + b, 0) / 5;
    const completedCount = state.completedActivities.length;
    const msg = `Analyse complète: ${state.player.name || 'Agent'}, tu as ${state.rings} Rings, une forme d'équipe de ${Math.round(avgForm)}%, et ${completedCount} activités complétées. ${avgForm > 65 ? 'Performances excellentes!' : 'Des améliorations sont possibles dans tes études!'} Continue sur cette trajectoire!`;
    addMsg(msg, 'analyse');
  }

  function handleTip() {
    const tip = tips[Math.floor(Math.random() * tips.length)];
    addMsg(tip, 'tip');
  }

  function handleMotivation() {
    const enc = encouragements[Math.floor(Math.random() * encouragements.length)];
    addMsg(enc, 'motivation');
  }

  function handleRepair() {
    const rep = repairs[Math.floor(Math.random() * repairs.length)];
    addMsg(rep, 'repair');
  }

  const msgColors: Record<string, string> = {
    analyse: 'var(--color-primary)',
    tip: 'var(--color-secondary)',
    motivation: 'var(--color-success)',
    repair: 'var(--color-robot)',
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      {/* Large robot display */}
      <div className="card-glow" style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <div
          className="animate-robot-idle"
          style={{
            fontSize: '5rem',
            filter: `drop-shadow(0 0 25px ${levelColor})`,
            marginBottom: '0.75rem',
            letterSpacing: '0.1em',
          }}
        >
          {emojis.join('')}
        </div>
        <div style={{ fontSize: '1.6rem', fontWeight: 900, color: levelColor, marginBottom: '0.25rem', textShadow: `0 0 15px ${levelColor}` }}>
          {robot.name}
        </div>
        <div className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
          Niveau {robot.level} — {levelName}
        </div>
        {robot.signature && (
          <div style={{
            fontStyle: 'italic',
            color: levelColor,
            fontSize: '0.95rem',
            background: `${levelColor}15`,
            borderRadius: '8px',
            padding: '0.75rem 1.25rem',
            border: `1px solid ${levelColor}40`,
            marginBottom: '0.75rem',
          }}>
            "{robot.signature}"
          </div>
        )}
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {state.totalRingsEarned} Rings au total · {milestone.rings - state.totalRingsEarned > 0 ? `${milestone.rings - state.totalRingsEarned} pour évoluer vers ${milestone.label}` : 'Niveau max atteint!'}
        </div>
      </div>

      {/* Evolution tree */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        🧬 ARBRE D'ÉVOLUTION
      </h3>
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        {[1, 2, 3, 4, 5, 6].map((lvl) => {
          const isCurrentLevel = robot.level === lvl;
          const isUnlocked = robot.level >= lvl;
          const c = levelColors[lvl];
          const emStr = (levelEmojis[lvl] || ['']).join('');
          const req = levelRequirements[lvl];
          const name = getLevelName(lvl);

          return (
            <div
              key={lvl}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.6rem',
                borderRadius: '8px',
                background: isCurrentLevel ? `${c}15` : 'transparent',
                border: isCurrentLevel ? `1px solid ${c}` : '1px solid transparent',
                marginBottom: '0.35rem',
                opacity: isUnlocked ? 1 : 0.4,
                transition: 'all 0.3s',
              }}
            >
              <div style={{ fontSize: '1.5rem', filter: isUnlocked ? `drop-shadow(0 0 8px ${c})` : 'none' }}>
                {emStr}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: isCurrentLevel ? 900 : 600, color: isUnlocked ? c : 'var(--text-muted)' }}>
                  Niveau {lvl}: {name} {isCurrentLevel ? '← Actuel' : ''}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {req > 0 ? `${req} Rings total requis` : 'Niveau de départ'}
                </div>
              </div>
              {isCurrentLevel && (
                <div className="badge badge-primary" style={{ fontSize: '0.65rem' }}>ACTIF</div>
              )}
              {!isUnlocked && (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>🔒 {req} Rings</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactions */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        💬 INTERAGIR AVEC {robot.name.toUpperCase()}
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
        {[
          { label: '🔍 Analyse de la situation', fn: handleAnalyse, color: 'var(--color-primary)' },
          { label: '♟️ Conseil stratégique', fn: handleTip, color: 'var(--color-secondary)' },
          { label: '💪 Phrase de motivation', fn: handleMotivation, color: 'var(--color-success)' },
          { label: '🔧 Mode Réparation', fn: handleRepair, color: 'var(--color-robot)' },
        ].map((btn) => (
          <button
            key={btn.label}
            onClick={btn.fn}
            style={{
              background: `${btn.color}15`,
              border: `1px solid ${btn.color}40`,
              color: btn.color,
              padding: '0.75rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontWeight: 700,
              fontSize: '0.85rem',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${btn.color}25`; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${btn.color}15`; }}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Active message */}
      {activeMsg && (
        <div
          className="card animate-fade-in"
          style={{
            marginBottom: '1rem',
            border: `1px solid ${msgColors[msgType] || 'var(--color-primary)'}`,
            background: `${msgColors[msgType] || 'var(--color-primary)'}08`,
          }}
        >
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <div style={{ fontSize: '1.5rem', filter: `drop-shadow(0 0 8px ${levelColor})` }}>
              {(levelEmojis[robot.level] || ['🤖'])[0]}
            </div>
            <div>
              <div style={{ fontWeight: 700, color: msgColors[msgType] || 'var(--color-primary)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                {robot.name.toUpperCase()} — {msgType === 'analyse' ? 'ANALYSE' : msgType === 'tip' ? 'CONSEIL' : msgType === 'motivation' ? 'MOTIVATION' : 'MODE RÉPARATION'}
              </div>
              <div style={{ color: 'var(--text-primary)', lineHeight: 1.6, fontSize: '0.9rem' }}>{activeMsg}</div>
            </div>
          </div>
        </div>
      )}

      {/* Equipment */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        🔧 ÉQUIPEMENT
      </h3>
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        {robot.equipment && equipmentIcons[robot.equipment] ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.5rem' }}>{equipmentIcons[robot.equipment].icon}</span>
            <div>
              <div style={{ fontWeight: 700 }}>{equipmentIcons[robot.equipment].name}</div>
              <div style={{ color: 'var(--color-success)', fontSize: '0.8rem' }}>✅ Équipement de départ actif</div>
            </div>
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Aucun équipement configuré</div>
        )}
        {state.powerUpActive && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--bg-border)' }}>
            <span style={{ fontSize: '1.5rem' }}>⚡</span>
            <div>
              <div style={{ fontWeight: 700 }}>Power-Up Concentration</div>
              <div style={{ color: 'var(--color-primary)', fontSize: '0.8rem' }}>+10% Rings actif</div>
            </div>
          </div>
        )}
      </div>

      {/* Message log */}
      {msgLog.length > 0 && (
        <div className="card">
          <div style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
            📋 Journal des messages
          </div>
          {msgLog.map((log, i) => (
            <div key={i} style={{ padding: '0.4rem 0', borderBottom: '1px solid var(--bg-border)', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.15rem' }}>
                <span style={{ color: msgColors[log.type] || 'var(--color-primary)', fontWeight: 700, fontSize: '0.7rem', textTransform: 'uppercase' }}>{log.type}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{log.time}</span>
              </div>
              <div style={{ color: 'var(--text-muted)', lineHeight: 1.4 }}>{log.text.slice(0, 100)}{log.text.length > 100 ? '...' : ''}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
