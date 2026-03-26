import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';
import { BossBattle } from '../components/BossBattle';

const bosses = [
  {
    id: 'boss1',
    name: 'Boss de la Procrastination',
    description: 'Il retarde tout, paralyse l\'action. Combats-le avec de l\'action immédiate!',
    emoji: '😴',
    tasks: [
      'Complète 3 sessions Pomodoro aujourd\'hui',
      'Termine 2 habitudes dans la même journée',
      'Commence une tâche "Corner Kick" dans les 5 min qui suivent',
    ],
    rings: 100,
  },
  {
    id: 'boss2',
    name: 'Boss de l\'Abandon',
    description: 'Il te dit d\'arrêter quand c\'est difficile. Prouve qu\'il a tort!',
    emoji: '🚫',
    tasks: [
      'Complète une semaine entière sans manquer de tâches quotidiennes',
      'Termine un défi académique que tu avais commencé et abandonné',
      'Écris ta déclaration Overdrive 5 fois de suite',
    ],
    rings: 150,
  },
  {
    id: 'boss3',
    name: 'Boss du Doute',
    description: 'Il te dit que tu n\'es pas capable. Écrase-le avec ta confiance!',
    emoji: '😰',
    tasks: [
      'Fais 5 déclarations Overdrive consécutives',
      'Atteins un score parfait 5/5 à un quiz académique',
      'Maintiens ta streak pendant 7 jours consécutifs',
    ],
    rings: 200,
  },
];

export function Phase4() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [bossTaskProgress, setBossTaskProgress] = useState<Record<string, number[]>>({});
  const [comebackText, setComebackText] = useState('');
  const [commitments, setCommitments] = useState<string[]>([]);
  const [newCommitment, setNewCommitment] = useState('');

  function handleTaskComplete(bossId: string, taskIndex: number) {
    setBossTaskProgress((prev) => {
      const current = prev[bossId] || [];
      if (current.includes(taskIndex)) return prev;
      return { ...prev, [bossId]: [...current, taskIndex] };
    });
  }

  function handleBossDefeat(bossId: string, rings: number) {
    if (state.bossesDefeated.includes(bossId)) return;
    const newState = addRings(
      { ...state, bossesDefeated: [...state.bossesDefeated, bossId] },
      rings
    );
    setState(newState);
    addNotification(`+${rings} Rings 💍 — BOSS VAINCU!`, 'rings');
  }

  function handleDailyCommitment() {
    const today = new Date().toISOString().split('T')[0];
    const key = `commitment_${today}`;
    if (state.completedActivities.includes(key)) return;
    const newState = addRings(
      { ...state, completedActivities: [...state.completedActivities, key] },
      10
    );
    setState(newState);
    addNotification('+10 Rings 💍 — Engagement quotidien!', 'rings');
  }

  function addCommitment() {
    if (!newCommitment.trim()) return;
    setCommitments((prev) => [...prev, newCommitment.trim()]);
    setNewCommitment('');
  }

  const today = new Date().toISOString().split('T')[0];
  const committedToday = state.completedActivities.includes(`commitment_${today}`);

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <div className="overdrive-title" style={{ fontSize: '1.5rem' }}>PHASE 4</div>
        <div style={{ color: 'var(--text-muted)' }}>Défi & Persévérance</div>
        <div style={{ marginTop: '0.5rem', color: 'var(--color-danger)', fontSize: '0.9rem' }}>
          ⚔️ {state.bossesDefeated.length}/3 Boss vaincus
        </div>
      </div>

      {/* Boss Battles */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        👾 BOSS BATTLES
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
        {bosses.map((boss) => {
          const progress = bossTaskProgress[boss.id] || [];
          const defeated = state.bossesDefeated.includes(boss.id);
          return (
            <BossBattle
              key={boss.id}
              boss={boss}
              progress={progress.length}
              defeated={defeated}
              onTaskComplete={handleTaskComplete}
              onDefeat={handleBossDefeat}
            />
          );
        })}
      </div>

      {/* Resilience Module */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        💪 MODULE RÉSILIENCE
      </h3>

      {/* Comeback tracking */}
      <div className="card" style={{ marginBottom: '1rem', border: '1px solid rgba(0,212,255,0.3)' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>🔄 Mon Arc de Retour</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          Note ici quand tu as surmonté une difficulté. C'est la preuve de ta résilience!
        </div>
        <textarea
          className="input-field"
          style={{ minHeight: '80px', marginBottom: '0.5rem', resize: 'vertical' }}
          placeholder="Ex: J'avais abandonné les maths pendant 2 jours, mais je suis revenu et j'ai eu 4/5 au quiz..."
          value={comebackText}
          onChange={(e) => setComebackText(e.target.value)}
        />
        {comebackText.trim() && (
          <button className="btn-primary" style={{ fontSize: '0.85rem' }} onClick={() => { setComebackText(''); addNotification('+5 Rings 💍 — Arc de retour noté!', 'rings'); const ns = addRings(state, 5); setState(ns); }}>
            💾 Enregistrer (+5 Rings)
          </button>
        )}
      </div>

      {/* Daily commitment */}
      <div className="card" style={{ marginBottom: '1rem', border: '1px solid rgba(255,215,0,0.3)' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>🎯 Je ne m'arrête pas!</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          Chaque jour, clique sur ce bouton pour renouveler ton engagement. Streak actuel: <strong>{state.streak} jours 🔥</strong>
        </div>
        {committedToday ? (
          <div style={{ color: 'var(--color-success)', fontWeight: 700 }}>✅ Engagement du jour renouvelé!</div>
        ) : (
          <button className="btn-secondary" style={{ width: '100%' }} onClick={handleDailyCommitment}>
            🔥 Je m'engage pour aujourd'hui (+10 Rings)
          </button>
        )}
      </div>

      {/* 30-day challenge tracker */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>📅 Défi 30 jours</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          Ton streak actuel: {state.streak} jours. Continue jusqu'à 30 pour un bonus massif!
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '0.75rem' }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: '24px', height: '24px', borderRadius: '4px', fontSize: '0.65rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: i < state.streak ? 'var(--color-danger)' : 'var(--bg-border)',
                color: i < state.streak ? '#000' : 'var(--text-muted)',
                fontWeight: i < state.streak ? 700 : 400,
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {30 - state.streak > 0 ? `${30 - state.streak} jours restants pour compléter le défi!` : '🏆 Défi 30 jours complété!'}
        </div>
      </div>

      {/* Personal commitments */}
      <div className="card">
        <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>📝 Mes Engagements Personnels</div>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <input
            className="input-field"
            placeholder="Ajouter un engagement..."
            value={newCommitment}
            onChange={(e) => setNewCommitment(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') addCommitment(); }}
          />
          <button className="btn-primary" style={{ padding: '0.5rem 0.75rem' }} onClick={addCommitment}>+</button>
        </div>
        {commitments.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0', borderBottom: '1px solid var(--bg-border)', fontSize: '0.9rem' }}>
            <span style={{ color: 'var(--color-success)' }}>⚡</span>
            <span>{c}</span>
          </div>
        ))}
        {commitments.length === 0 && (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>Aucun engagement ajouté. Sois précis!</div>
        )}
      </div>
    </div>
  );
}
