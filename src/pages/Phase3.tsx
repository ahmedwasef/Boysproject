import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';

type Tab3 = 'coding' | 'impression3d' | 'finance' | 'soccer';

interface Blueprint {
  id: string;
  name: string;
  icon: string;
  unlockCondition: string;
  unlockKey: string;
  color: string;
  description: string;
  difficulty: string;
}

const blueprints: Blueprint[] = [
  { id: 'bp1', name: 'Formes Géométriques', icon: '📐', unlockCondition: 'Compléter Maths Unité 1', unlockKey: 'quiz_maths_0', color: 'var(--color-primary)', description: 'Cubes, sphères, pyramides — apprends les bases de la CAO.', difficulty: '⭐ Débutant' },
  { id: 'bp2', name: 'Figurine Animal', icon: '🐱', unlockCondition: 'Compléter Sciences Unité 1', unlockKey: 'quiz_sciences_0', color: 'var(--color-success)', description: 'Crée un animal stylisé en couches simples.', difficulty: '⭐⭐ Intermédiaire' },
  { id: 'bp3', name: 'Monument Historique', icon: '🏛️', unlockCondition: 'Compléter Histoire Unité 1', unlockKey: 'quiz_histoire_0', color: 'var(--color-secondary)', description: 'Reproduis un monument canadien ou québécois.', difficulty: '⭐⭐ Intermédiaire' },
  { id: 'bp4', name: 'Boîtier Raspberry Pi', icon: '🖥️', unlockCondition: 'Compléter Code Lab niveau 3', unlockKey: 'codelab_3', color: 'var(--color-robot)', description: 'Design un boîtier fonctionnel pour un mini-ordinateur.', difficulty: '⭐⭐⭐ Avancé' },
  { id: 'bp5', name: 'Figurine Sonic', icon: '💙', unlockCondition: 'Compléter Phase 3', unlockKey: 'phase3_complete', color: 'var(--color-primary)', description: 'Le Sonic officiel OVERDRIVE en 3D!', difficulty: '⭐⭐⭐ Avancé' },
  { id: 'bp6', name: 'Robot Mechanix 3D', icon: '🤖', unlockCondition: 'Compléter Phase 5', unlockKey: 'phase5_complete', color: 'var(--color-robot)', description: 'Ton robot compagnon en figurine imprimable!', difficulty: '⭐⭐⭐⭐ Expert' },
];

const businessSimulations = [
  {
    id: 'sim1',
    title: '🎮 Boutique de Jeux',
    desc: 'Tu as 100$ de budget. Tu achètes 10 jeux à 8$ et tu les revends à 15$. Quel est ton profit?',
    answer: '70',
    hint: '(15-8) × 10 = ?',
    rings: 15,
  },
  {
    id: 'sim2',
    title: '⚽ Vente de Maillots',
    desc: 'Tu produis 20 maillots pour 200$. Tu en vends 15 à 18$ et 5 à 12$. Quel est ton profit?',
    answer: '130',
    hint: '(15×18) + (5×12) - 200 = ?',
    rings: 20,
  },
  {
    id: 'sim3',
    title: '🤖 App Mobile',
    desc: 'Développer une app coûte 500$. Elle génère 50$/mois. En combien de mois récupères-tu ton investissement?',
    answer: '10',
    hint: '500 ÷ 50 = ?',
    rings: 25,
  },
];

export function Phase3() {
  const { state, setState, addNotification } = useContext(AppContext);
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab3>('impression3d');
  const [simAnswers, setSimAnswers] = useState<Record<string, string>>({});
  const [simResults, setSimResults] = useState<Record<string, boolean>>({});

  function checkBlueprint(bp: Blueprint): boolean {
    return state.completedActivities.includes(bp.unlockKey) || state.unlockedBlueprints.includes(bp.id);
  }

  function handleSimAnswer(simId: string, answer: string, correct: string, rings: number) {
    if (simResults[simId] !== undefined) return;
    const isCorrect = answer.trim() === correct;
    setSimResults((prev) => ({ ...prev, [simId]: isCorrect }));
    if (isCorrect && !state.completedActivities.includes(`sim_${simId}`)) {
      const newState = addRings({ ...state, completedActivities: [...state.completedActivities, `sim_${simId}`] }, rings);
      setState(newState);
      addNotification(`+${rings} Rings 💍 — Bonne réponse!`, 'rings');
    }
  }

  const tabs: { id: Tab3; label: string; icon: string }[] = [
    { id: 'impression3d', label: 'Impression 3D', icon: '📐' },
    { id: 'coding', label: 'Coding', icon: '💻' },
    { id: 'finance', label: 'Finance Junior', icon: '💰' },
    { id: 'soccer', label: 'Soccer Pro', icon: '⚽' },
  ];

  const avgForm = Math.round(Object.values(state.soccer.players).reduce((a, b) => a + b, 0) / 5);

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <div className="overdrive-title" style={{ fontSize: '1.5rem' }}>PHASE 3</div>
        <div style={{ color: 'var(--text-muted)' }}>Technologies & Projets</div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--bg-border)', marginBottom: '1.25rem', overflowX: 'auto' }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: '0.6rem 0.75rem', border: 'none', background: 'none', cursor: 'pointer', color: tab === t.id ? 'var(--color-primary)' : 'var(--text-muted)', borderBottom: tab === t.id ? '2px solid var(--color-primary)' : '2px solid transparent', fontWeight: tab === t.id ? 700 : 400, whiteSpace: 'nowrap', fontFamily: 'inherit', fontSize: '0.85rem' }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {tab === 'impression3d' && (
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Complète des défis académiques pour débloquer des blueprints d'impression 3D!
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
            {blueprints.map((bp) => {
              const unlocked = checkBlueprint(bp);
              return (
                <div key={bp.id} className="card" style={{ border: unlocked ? `1px solid ${bp.color}` : '1px solid var(--bg-border)', opacity: unlocked ? 1 : 0.5 }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>{bp.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem', color: unlocked ? bp.color : 'var(--text-muted)' }}>
                    {unlocked ? '' : '🔒 '}{bp.name}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>{bp.description}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>{bp.difficulty}</div>
                  {unlocked ? (
                    <div className="badge badge-success" style={{ fontSize: '0.65rem' }}>✅ Débloqué!</div>
                  ) : (
                    <div style={{ fontSize: '0.75rem', color: bp.color, background: `${bp.color}15`, borderRadius: '4px', padding: '0.25rem 0.5rem' }}>
                      🔓 {bp.unlockCondition}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'coding' && (
        <div>
          <div className="card" style={{ marginBottom: '1rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>💻</div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>Code Lab OVERDRIVE</div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Accède au Code Lab complet avec tous les défis de programmation.
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'var(--color-primary)', fontWeight: 900, fontSize: '1.3rem' }}>{state.codeLabLevel}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Niveau actuel</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'var(--color-secondary)', fontWeight: 900, fontSize: '1.3rem' }}>5</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Niveaux total</div>
              </div>
            </div>
            <button className="btn-primary" onClick={() => navigate('/codelab')}>
              🖥️ Ouvrir le Code Lab
            </button>
          </div>
          <div className="card">
            <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>🗺️ Feuille de route Coding</div>
            {['Scratch Débutant', 'Scratch Avancé', 'Python Intro', 'Python Intermédiaire', 'Python + TinkerCAD'].map((level, i) => {
              const done = state.completedActivities.includes(`codelab_${i + 1}`);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.4rem 0', borderBottom: '1px solid var(--bg-border)' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: done ? 'var(--color-success)' : 'var(--bg-border)', border: '1px solid var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: '#000', flexShrink: 0 }}>
                    {done ? '✓' : i + 1}
                  </div>
                  <span style={{ color: done ? 'var(--color-success)' : 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Niveau {i + 1}: {level}
                  </span>
                  {done && <div className="badge badge-success" style={{ fontSize: '0.65rem', marginLeft: 'auto' }}>✅</div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'finance' && (
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Simulations de mini-entreprises. Résous les problèmes financiers pour gagner des Rings!
          </div>
          {businessSimulations.map((sim) => {
            const result = simResults[sim.id];
            return (
              <div key={sim.id} className="card" style={{ marginBottom: '0.75rem', border: result === true ? '1px solid var(--color-success)' : result === false ? '1px solid var(--color-danger)' : '1px solid var(--bg-border)' }}>
                <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{sim.title}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{sim.desc}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '0.75rem' }}>Indice: {sim.hint}</div>
                {result === undefined ? (
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                      className="input-field"
                      style={{ flex: 1, minWidth: '100px', padding: '0.5rem' }}
                      placeholder="Ta réponse ($)"
                      value={simAnswers[sim.id] || ''}
                      onChange={(e) => setSimAnswers((prev) => ({ ...prev, [sim.id]: e.target.value }))}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleSimAnswer(sim.id, simAnswers[sim.id] || '', sim.answer, sim.rings); }}
                    />
                    <button
                      className="btn-primary"
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                      onClick={() => handleSimAnswer(sim.id, simAnswers[sim.id] || '', sim.answer, sim.rings)}
                    >
                      Vérifier
                    </button>
                  </div>
                ) : result ? (
                  <div style={{ color: 'var(--color-success)', fontWeight: 700 }}>✅ Correct! +{sim.rings} Rings gagnés!</div>
                ) : (
                  <div>
                    <div style={{ color: 'var(--color-danger)', fontSize: '0.85rem', marginBottom: '0.35rem' }}>❌ La bonne réponse était: {sim.answer}$</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>🔧 Analyse: {sim.hint} = {sim.answer}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'soccer' && (
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Analyse avancée de ta performance d'équipe.
          </div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>📊 Analytiques d'équipe</div>
            {Object.entries(state.soccer.players).map(([key, form]) => {
              const names: Record<string, string> = { algebro: 'Algebro (Maths)', verbius: 'Verbius (Français)', technomax: 'Technomax (Sciences)', globalio: 'Globalio (Géo)', coderunner: 'Coderunner (Histoire)' };
              const color = form >= 70 ? 'var(--color-success)' : form >= 40 ? 'var(--color-secondary)' : 'var(--color-danger)';
              return (
                <div key={key} style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                    <span>{names[key] || key}</span>
                    <span style={{ color, fontWeight: 700 }}>{form}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${form}%`, background: color }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>🏆 Statistiques globales</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[
                { label: 'Forme moyenne', value: `${avgForm}%`, color: avgForm >= 65 ? 'var(--color-success)' : 'var(--color-secondary)' },
                { label: 'Victoires', value: state.soccer.wins.toString(), color: 'var(--color-success)' },
                { label: 'Nuls', value: state.soccer.draws.toString(), color: 'var(--color-secondary)' },
                { label: 'Défaites', value: state.soccer.losses.toString(), color: 'var(--color-danger)' },
                { label: 'Points totaux', value: `${state.soccer.wins * 3 + state.soccer.draws}`, color: 'var(--color-primary)' },
                { label: 'Matchs joués', value: `${state.soccer.wins + state.soccer.draws + state.soccer.losses}`, color: 'var(--text-muted)' },
              ].map((stat, i) => (
                <div key={i} className="card" style={{ textAlign: 'center', padding: '0.75rem' }}>
                  <div style={{ color: stat.color, fontWeight: 900, fontSize: '1.3rem' }}>{stat.value}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <button className="btn-primary" style={{ width: '100%' }} onClick={() => navigate('/soccer')}>
            ⚽ Voir la Ligue complète
          </button>
        </div>
      )}
    </div>
  );
}
