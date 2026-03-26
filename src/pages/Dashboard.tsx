import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../App';
import { getLevelName } from '../store/gameState';

const subjects = [
  { key: 'maths',      label: 'Mathématiques', icon: '🔢', color: '#00d4ff', to: '/phase/2' },
  { key: 'francais',   label: 'Français',       icon: '📖', color: '#00ff88', to: '/phase/2' },
  { key: 'sciences',   label: 'Sciences',       icon: '🔬', color: '#9d4edd', to: '/phase/2' },
  { key: 'geographie', label: 'Géographie',     icon: '🗺️', color: '#ffd700', to: '/phase/2' },
  { key: 'histoire',   label: 'Histoire',       icon: '📜', color: '#ff6b6b', to: '/phase/2' },
];

const extras = [
  { icon: '🖥️', label: 'Code Lab',  to: '/codelab', color: '#00ff88' },
  { icon: '🔧', label: 'Atelier 3D', to: '/phase/3', color: '#9d4edd' },
  { icon: '⚽', label: 'Soccer',     to: '/soccer',  color: '#00cc44' },
];

export function Dashboard() {
  const { state } = useContext(AppContext);
  const levelName = getLevelName(state.robot.level);

  // How many units completed per subject (4 units each)
  const progress = subjects.map((s) => {
    const done = [0, 1, 2, 3].filter((i) =>
      state.completedActivities.includes(`quiz_${s.key}_${i}`)
    ).length;
    return { ...s, done, total: 4 };
  });

  const totalDone = progress.reduce((acc, s) => acc + s.done, 0);
  const totalPossible = progress.reduce((acc, s) => acc + s.total, 0);

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '1rem 1rem 2rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingTop: '0.25rem' }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: '1.1rem' }}>{state.player.name || 'Agent'}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{levelName} · {state.streak > 0 ? `🔥 ${state.streak} j` : 'Commence aujourd\'hui'}</div>
        </div>
        <div style={{ fontWeight: 900, fontSize: '1.3rem', letterSpacing: '0.15em', color: 'var(--color-primary)' }}>OVERDRIVE</div>
      </div>

      {/* Overall progress bar */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)', borderRadius: '10px', padding: '1rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Progression globale</span>
          <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{totalDone} / {totalPossible} unités</span>
        </div>
        <div style={{ height: '8px', background: 'var(--bg-border)', borderRadius: '4px' }}>
          <div style={{ height: '100%', width: `${(totalDone / totalPossible) * 100}%`, background: 'var(--color-primary)', borderRadius: '4px', transition: 'width 0.4s' }} />
        </div>
      </div>

      {/* Subject progress list */}
      <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '0.6rem' }}>
        MATIÈRES
      </div>
      <div style={{ marginBottom: '1.25rem' }}>
        {progress.map((s) => (
          <Link key={s.key} to={s.to} style={{ textDecoration: 'none' }}>
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                background: 'var(--bg-card)', border: '1px solid var(--bg-border)',
                borderRadius: '8px', padding: '0.7rem 0.9rem', marginBottom: '0.4rem',
                cursor: 'pointer', transition: 'border-color 0.2s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = s.color; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--bg-border)'; }}
            >
              <span style={{ fontSize: '1.3rem' }}>{s.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{s.label}</div>
                <div style={{ height: '4px', background: 'var(--bg-border)', borderRadius: '2px', marginTop: '0.35rem' }}>
                  <div style={{ height: '100%', width: `${(s.done / s.total) * 100}%`, background: s.color, borderRadius: '2px', transition: 'width 0.4s' }} />
                </div>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', flexShrink: 0 }}>
                {s.done}/{s.total}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Extra sections */}
      <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '0.6rem' }}>
        COMPÉTENCES SPÉCIALES
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {extras.map((e) => (
          <Link key={e.to} to={e.to} style={{ textDecoration: 'none' }}>
            <div
              style={{
                background: 'var(--bg-card)', border: '1px solid var(--bg-border)',
                borderRadius: '8px', padding: '0.9rem 0.5rem', textAlign: 'center',
                cursor: 'pointer', transition: 'border-color 0.2s',
              }}
              onMouseEnter={(ev) => { (ev.currentTarget as HTMLDivElement).style.borderColor = e.color; }}
              onMouseLeave={(el) => { (el.currentTarget as HTMLDivElement).style.borderColor = 'var(--bg-border)'; }}
            >
              <div style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>{e.icon}</div>
              <div style={{ fontSize: '0.75rem', color: e.color, fontWeight: 600 }}>{e.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent activity log */}
      {state.activityLog.length > 0 && (
        <>
          <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '0.6rem' }}>
            ACTIVITÉ RÉCENTE
          </div>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)', borderRadius: '10px', overflow: 'hidden' }}>
            {state.activityLog.slice(0, 6).map((log) => (
              <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 1rem', borderBottom: '1px solid var(--bg-border)', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{log.text}</span>
                <span style={{ color: 'var(--color-secondary)', fontWeight: 700, flexShrink: 0, marginLeft: '0.5rem' }}>+{log.rings} 💍</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
