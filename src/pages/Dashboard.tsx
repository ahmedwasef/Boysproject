import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../App';
import { addRings, getLevelName } from '../store/gameState';
import { MechanixWidget } from '../components/MechanixWidget';
import { dailyBriefs, encouragements } from '../utils/mechanixMessages';

const turboBoosters = [
  '⚡ Fais 10 répétitions d\'un exercice de maths en 5 min!',
  '📖 Lis 2 pages de ton manuel de français à voix haute.',
  '🧠 Écris 3 choses que tu as apprises cette semaine.',
  '💪 Fais 20 sauts sur place puis reviens studier!',
  '🎯 Résous un problème de maths difficile en 5 min.',
  '📝 Écris ta phrase signature Overdrive 5 fois.',
  '🔬 Trouve 1 exemple de science dans ta maison maintenant.',
  '🗺️ Place 5 capitales sur une carte mentale.',
  '⚽ Visualise ton équipe gagner le match cette semaine.',
  '🤖 Décris les 3 forces de Mechanix à voix haute.',
];

const quickActions = [
  { icon: '📚', label: 'Académique', to: '/phase/2', color: 'var(--color-primary)' },
  { icon: '⚽', label: 'Ligue Soccer', to: '/soccer', color: 'var(--color-soccer)' },
  { icon: '💰', label: 'Banque', to: '/bank', color: 'var(--color-secondary)' },
  { icon: '🖥️', label: 'Code Lab', to: '/codelab', color: 'var(--color-success)' },
  { icon: '🔧', label: 'Atelier 3D', to: '/phase/3', color: 'var(--color-robot)' },
  { icon: '🤖', label: 'Mechanix', to: '/robot', color: 'var(--color-robot)' },
];

export function Dashboard() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [turboVisible, setTurboVisible] = useState(false);
  const [turboChallenge, setTurboChallenge] = useState('');
  const [turboDone, setTurboDone] = useState(false);

  const dailyMsg = dailyBriefs[new Date().getDate() % dailyBriefs.length];
  const levelName = getLevelName(state.robot.level);

  function handleMissionComplete(missionId: string) {
    const mission = state.weeklyMissions.find((m) => m.id === missionId);
    if (!mission || mission.completed) return;
    const newMissions = state.weeklyMissions.map((m) =>
      m.id === missionId ? { ...m, completed: true } : m
    );
    const newState = addRings({ ...state, weeklyMissions: newMissions }, mission.rings);
    setState(newState);
    addNotification(`+${mission.rings} Rings 💍`, 'rings');
  }

  function handleTurboBoost() {
    const random = turboBoosters[Math.floor(Math.random() * turboBoosters.length)];
    setTurboChallenge(random);
    setTurboVisible(true);
    setTurboDone(false);
  }

  function handleTurboDone() {
    if (turboDone) return;
    const newState = addRings(state, 15);
    setState(newState);
    addNotification('+15 Rings 💍 — Turbo Boost!', 'rings');
    setTurboDone(true);
  }

  const missionBorderColors = { main: 'var(--color-secondary)', secondary: 'var(--color-primary)', bonus: 'var(--color-robot)' };
  const recentLogs = state.activityLog.slice(0, 5);

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', paddingTop: '0.5rem' }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: '1rem', color: 'var(--text-primary)' }}>
            {state.player.name || 'Agent'}
          </div>
          <div className="badge badge-primary" style={{ fontSize: '0.65rem' }}>
            Phase {state.currentPhase} · {levelName}
          </div>
        </div>
        <div className="overdrive-title" style={{ fontSize: '1.4rem', letterSpacing: '0.2em' }}>OVERDRIVE</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ fontSize: '1.1rem' }} className="animate-ring-spin">💍</span>
          <span style={{ color: 'var(--color-secondary)', fontWeight: 900 }}>{state.rings}</span>
        </div>
      </div>

      {/* Hero: Mechanix + Mission */}
      <div className="card-glow" style={{ marginBottom: '1rem', textAlign: 'center' }}>
        <MechanixWidget
          level={state.robot.level}
          name={state.robot.name}
          signature={state.robot.signature}
          color={state.robot.color}
          large={false}
        />
        <div style={{ marginTop: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9rem' }}>
          "{dailyMsg}"
        </div>
        <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.2rem' }}>🔥</span>
          <span style={{ color: 'var(--color-danger)', fontWeight: 700 }}>{state.streak} jour{state.streak !== 1 ? 's' : ''} de streak</span>
        </div>
      </div>

      {/* Weekly Missions */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
        🎯 MISSIONS DE LA SEMAINE
      </h3>
      <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
        {state.weeklyMissions.map((mission) => (
          <div
            key={mission.id}
            className="card"
            style={{
              minWidth: '180px',
              border: `1px solid ${missionBorderColors[mission.type]}`,
              opacity: mission.completed ? 0.7 : 1,
              flexShrink: 0,
            }}
          >
            <div style={{ fontSize: '0.75rem', color: missionBorderColors[mission.type], fontWeight: 700, marginBottom: '0.25rem', textTransform: 'uppercase' }}>
              {mission.type === 'main' ? '⭐ Principale' : mission.type === 'secondary' ? '🥈 Secondaire' : '💎 Bonus'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              {mission.name}
            </div>
            <div style={{ color: 'var(--color-secondary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              +{mission.rings} 💍
            </div>
            {mission.completed ? (
              <div style={{ color: 'var(--color-success)', fontSize: '0.8rem', fontWeight: 700 }}>✅ Complété!</div>
            ) : (
              <button
                className="btn-primary"
                style={{ width: '100%', padding: '0.4rem', fontSize: '0.8rem' }}
                onClick={() => handleMissionComplete(mission.id)}
              >
                Compléter
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem' }}>💍</div>
          <div style={{ color: 'var(--color-secondary)', fontWeight: 900, fontSize: '1.3rem' }}>{state.rings}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Rings</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem' }}>💰</div>
          <div style={{ color: 'var(--color-secondary)', fontWeight: 900, fontSize: '1.3rem' }}>{state.credits}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Crédits</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem' }}>🔥</div>
          <div style={{ color: 'var(--color-danger)', fontWeight: 900, fontSize: '1.3rem' }}>{state.streak}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Jours de streak</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem' }}>📊</div>
          <div style={{ color: 'var(--color-primary)', fontWeight: 900, fontSize: '1.3rem' }}>Phase {state.currentPhase}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Phase actuelle</div>
        </div>
      </div>

      {/* Quick Actions */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
        ⚡ ACTIONS RAPIDES
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
        {quickActions.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            style={{ textDecoration: 'none' }}
          >
            <div
              className="card"
              style={{
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: `1px solid ${action.color}30`,
                padding: '1rem 0.5rem',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = action.color; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = `${action.color}30`; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>{action.icon}</div>
              <div style={{ fontSize: '0.75rem', color: action.color, fontWeight: 600 }}>{action.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Turbo Boost */}
      <div className="card" style={{ marginBottom: '1rem', border: '1px solid rgba(255,215,0,0.3)' }}>
        <div style={{ fontWeight: 700, color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>
          ⚡ Énergie basse? Active le TURBO BOOST!
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          Un mini-défi de 5 minutes max pour relancer la machine.
        </div>
        {!turboVisible ? (
          <button className="btn-secondary" onClick={handleTurboBoost} style={{ width: '100%' }}>
            ⚡ Obtenir un Turbo Boost
          </button>
        ) : (
          <div>
            <div style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid var(--color-secondary)', borderRadius: '8px', padding: '0.75rem', marginBottom: '0.75rem', color: 'var(--text-primary)', fontWeight: 600 }}>
              {turboChallenge}
            </div>
            {!turboDone ? (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-success" style={{ flex: 1 }} onClick={handleTurboDone}>✅ C'est fait! (+15 Rings)</button>
                <button className="btn-ghost" onClick={handleTurboBoost}>🔄 Autre défi</button>
              </div>
            ) : (
              <div style={{ color: 'var(--color-success)', fontWeight: 700, textAlign: 'center' }}>
                🔥 Turbo Boost activé! +15 Rings gagnés!
              </div>
            )}
          </div>
        )}
      </div>

      {/* Recent Activity */}
      {recentLogs.length > 0 && (
        <div className="card">
          <div style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
            📋 Activité récente
          </div>
          {recentLogs.map((log) => (
            <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.4rem 0', borderBottom: '1px solid var(--bg-border)', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>{log.text}</span>
              <span style={{ color: 'var(--color-secondary)', fontWeight: 700 }}>+{log.rings} 💍</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
