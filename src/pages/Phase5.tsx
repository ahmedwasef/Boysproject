import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addRings, getLevelName } from '../store/gameState';

const reflectionQuestions = [
  "Quelle est ta plus grande fierté de cette année OVERDRIVE?",
  "Quelle compétence as-tu le plus améliorée? Comment?",
  "Décris un moment où tu as surmonté une difficulté importante.",
  "Comment ton robot Mechanix t'a-t-il aidé à te motiver?",
  "Quel conseil donnerais-tu à quelqu'un qui commence ce programme?",
  "Quelle habitude a le plus transformé ta routine?",
  "Comment ton équipe de soccer reflète-t-elle tes progrès académiques?",
  "Quel est ton objectif pour l'année prochaine?",
];

const badges = [
  { id: 'first_quiz', label: '🎯 Premier Quiz', desc: 'Premier défi académique complété', color: 'var(--color-primary)' },
  { id: 'habit_master', label: '🔥 Maître des Habitudes', desc: '7 jours de streak', color: 'var(--color-danger)' },
  { id: 'code_starter', label: '💻 Codeur Junior', desc: 'Premier projet Code Lab complété', color: 'var(--color-success)' },
  { id: 'soccer_champ', label: '⚽ Champion du Soccer', desc: 'Première victoire au soccer', color: 'var(--color-soccer)' },
  { id: 'boss_hunter', label: '👾 Chasseur de Boss', desc: 'Premier boss vaincu', color: 'var(--color-robot)' },
  { id: 'overdrive_agent', label: '⚡ Agent Overdrive', desc: 'Onboarding complété', color: 'var(--color-secondary)' },
  { id: 'ring_collector', label: '💍 Collectionneur', desc: '100 Rings total gagnés', color: 'var(--color-secondary)' },
  { id: 'final_form', label: '🌟 Forme Finale', desc: '2000 Rings total atteints', color: '#ff00ff' },
];

export function Phase5() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [reflections, setReflections] = useState<Record<number, string>>({});
  const [reflectionSaved, setReflectionSaved] = useState(false);
  const [showTransform, setShowTransform] = useState(false);

  const autonomyScore = Math.min(100, Math.round(
    (state.completedActivities.length * 2) +
    (state.streak * 3) +
    (state.bossesDefeated.length * 10) +
    (state.habits.filter((h) => h.streak >= 7).length * 15)
  ));

  function earnedBadge(badge: typeof badges[0]): boolean {
    if (badge.id === 'first_quiz') return state.completedActivities.some((a) => a.startsWith('quiz_'));
    if (badge.id === 'habit_master') return state.habits.some((h) => h.streak >= 7);
    if (badge.id === 'code_starter') return state.completedActivities.includes('codelab_1');
    if (badge.id === 'soccer_champ') return state.soccer.wins > 0;
    if (badge.id === 'boss_hunter') return state.bossesDefeated.length > 0;
    if (badge.id === 'overdrive_agent') return state.phase0Completed;
    if (badge.id === 'ring_collector') return state.totalRingsEarned >= 100;
    if (badge.id === 'final_form') return state.totalRingsEarned >= 2000;
    return false;
  }

  function handleOmegaUnlock() {
    if (state.totalRingsEarned < 2000) return;
    setShowTransform(true);
    setTimeout(() => setShowTransform(false), 4000);
    const newState = addRings(state, 0);
    addNotification('✨ MECHANIX OVERDRIVE — TRANSFORMATION FINALE!', 'levelup');
    setState(newState);
  }

  function saveReflection() {
    if (Object.keys(reflections).length < 3) return;
    const newState = addRings({ ...state, completedActivities: [...state.completedActivities.filter((a) => a !== 'bilan'), 'bilan'] }, 50);
    setState(newState);
    setReflectionSaved(true);
    addNotification('+50 Rings 💍 — Bilan de l\'année complété!', 'rings');
  }

  const earnedBadgesCount = badges.filter(earnedBadge).length;

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      {showTransform && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '6rem', animation: 'robot-idle 0.5s ease-in-out infinite' }}>✨🌟🤖🌟✨</div>
          <div style={{ fontSize: '2rem', fontWeight: 900, color: '#ff00ff', textShadow: '0 0 30px #ff00ff', marginTop: '1rem' }}>MECHANIX OVERDRIVE!</div>
          <div style={{ color: 'var(--color-primary)', marginTop: '0.5rem' }}>Transformation finale accomplie!</div>
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <div className="overdrive-title" style={{ fontSize: '1.5rem' }}>PHASE 5</div>
        <div style={{ color: 'var(--text-muted)' }}>Maîtrise & Autonomie</div>
      </div>

      {/* Autonomy Score */}
      <div className="card-glow" style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>🏆 Score d'Autonomie OVERDRIVE</div>
        <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 0.75rem' }}>
          <svg width="120" height="120" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="60" cy="60" r="50" fill="none" stroke="var(--bg-border)" strokeWidth="10" />
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke={autonomyScore >= 80 ? 'var(--color-success)' : autonomyScore >= 50 ? 'var(--color-secondary)' : 'var(--color-primary)'}
              strokeWidth="10"
              strokeDasharray={`${2 * Math.PI * 50}`}
              strokeDashoffset={`${2 * Math.PI * 50 * (1 - autonomyScore / 100)}`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--color-success)' }}>{autonomyScore}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>/ 100</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <div>Activités: {state.completedActivities.length}</div>
          <div>Streak: {state.streak}j</div>
          <div>Boss: {state.bossesDefeated.length}/3</div>
        </div>
      </div>

      {/* Portfolio */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>📁 Mon Portfolio Overdrive</div>
        {[
          { label: 'Défis académiques', value: state.completedActivities.filter((a) => a.startsWith('quiz_')).length, icon: '📚', color: 'var(--color-primary)' },
          { label: 'Niveaux Code Lab', value: state.codeLabLevel - 1, icon: '💻', color: 'var(--color-success)' },
          { label: 'Boss vaincus', value: state.bossesDefeated.length, icon: '👾', color: 'var(--color-danger)' },
          { label: 'Rings total', value: state.totalRingsEarned, icon: '💍', color: 'var(--color-secondary)' },
          { label: 'Victoires soccer', value: state.soccer.wins, icon: '⚽', color: 'var(--color-soccer)' },
          { label: 'Niveau Mechanix', value: `${getLevelName(state.robot.level)}`, icon: '🤖', color: 'var(--color-robot)' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--bg-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>{item.icon}</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.label}</span>
            </div>
            <span style={{ fontWeight: 900, color: item.color }}>{item.value}</span>
          </div>
        ))}
      </div>

      {/* Mechanix Overdrive unlock */}
      <div className="card" style={{ marginBottom: '1.25rem', border: '1px solid rgba(255,0,255,0.3)', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✨🤖✨</div>
        <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>Mechanix Overdrive</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          Transformation finale: 2000 Rings total requis
        </div>
        <div className="progress-bar" style={{ marginBottom: '0.75rem' }}>
          <div className="progress-fill" style={{ width: `${Math.min(100, (state.totalRingsEarned / 2000) * 100)}%`, background: 'linear-gradient(90deg, var(--color-primary), #ff00ff)' }} />
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
          {state.totalRingsEarned}/2000 Rings ({Math.round((state.totalRingsEarned / 2000) * 100)}%)
        </div>
        <button
          className={state.totalRingsEarned >= 2000 ? 'btn-secondary' : 'btn-disabled'}
          onClick={handleOmegaUnlock}
          disabled={state.totalRingsEarned < 2000}
        >
          {state.totalRingsEarned >= 2000 ? '✨ Activer la Transformation!' : `${2000 - state.totalRingsEarned} Rings manquants`}
        </button>
      </div>

      {/* Badges */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>🎖️ Mur des Badges ({earnedBadgesCount}/{badges.length})</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.5rem' }}>
          {badges.map((badge) => {
            const earned = earnedBadge(badge);
            return (
              <div key={badge.id} style={{ textAlign: 'center', padding: '0.75rem', borderRadius: '8px', background: earned ? `${badge.color}15` : 'var(--bg-border)', border: `1px solid ${earned ? badge.color : 'transparent'}`, opacity: earned ? 1 : 0.4 }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{badge.label.split(' ')[0]}</div>
                <div style={{ fontWeight: 700, fontSize: '0.75rem', color: earned ? badge.color : 'var(--text-muted)' }}>
                  {badge.label.split(' ').slice(1).join(' ')}
                </div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{badge.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reflection */}
      <div className="card">
        <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>📖 Mon Bilan de l'Année</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          Réponds à au moins 3 questions pour compléter ton bilan (+50 Rings).
        </div>
        {reflectionSaved ? (
          <div style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid var(--color-success)', borderRadius: '8px', padding: '1rem' }}>
            <div style={{ color: 'var(--color-success)', fontWeight: 700, marginBottom: '0.5rem' }}>✅ Bilan sauvegardé!</div>
            {Object.entries(reflections).map(([idx, text]) => (
              <div key={idx} style={{ marginBottom: '0.75rem' }}>
                <div style={{ color: 'var(--color-primary)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{reflectionQuestions[parseInt(idx)]}</div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontStyle: 'italic' }}>{text}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {reflectionQuestions.map((q, i) => (
              <div key={i} style={{ marginBottom: '0.75rem' }}>
                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                  {i + 1}. {q}
                </label>
                <textarea
                  className="input-field"
                  style={{ minHeight: '60px', resize: 'vertical' }}
                  placeholder="Ta réponse..."
                  value={reflections[i] || ''}
                  onChange={(e) => setReflections((prev) => ({ ...prev, [i]: e.target.value }))}
                />
              </div>
            ))}
            <button
              className={Object.keys(reflections).filter((k) => reflections[parseInt(k)].trim()).length >= 3 ? 'btn-success' : 'btn-disabled'}
              style={{ width: '100%' }}
              onClick={saveReflection}
              disabled={Object.keys(reflections).filter((k) => reflections[parseInt(k)].trim()).length < 3}
            >
              💾 Sauvegarder mon bilan (+50 Rings)
            </button>
          </>
        )}
      </div>
    </div>
  );
}
