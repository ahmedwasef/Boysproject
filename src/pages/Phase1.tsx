import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';

type Tab = 'tactics' | 'routine' | 'habits' | 'frontieres' | 'declaration';
type Quadrant = 'cc' | 'ent' | 'pl' | 'hj';

const routineBlocks = [
  { id: 'r1', time: '6:30', label: '🌅 Échauffement — Réveil actif' },
  { id: 'r2', time: '7:00', label: '⚽ Match — Départ à l\'école' },
  { id: 'r3', time: '8:00', label: '📚 Entraînement — Cours' },
  { id: 'r4', time: '15:30', label: '🧃 Vestiaires — Retour à la maison' },
  { id: 'r5', time: '16:00', label: '⚡ Pomodoro 1 — Devoirs' },
  { id: 'r6', time: '16:30', label: '⚡ Pomodoro 2 — Étude' },
  { id: 'r7', time: '17:30', label: '🎮 Zone libre' },
  { id: 'r8', time: '21:00', label: '🌙 Bilan du jour + préparation demain' },
  { id: 'r9', time: '21:30', label: '😴 Récupération — Sommeil' },
];

const availableHabits = [
  { id: 'h1', name: '📖 Lire 15 min avant de dormir' },
  { id: 'h2', name: '💧 Boire 8 verres d\'eau' },
  { id: 'h3', name: '⚡ Faire 2 Pomodoros de devoirs' },
  { id: 'h4', name: '🏃 Bouger 20 min dehors' },
  { id: 'h5', name: '📝 Écrire 1 chose positive de ma journée' },
  { id: 'h6', name: '🎯 Revoir mes objectifs le matin' },
];

const scenarios = [
  {
    id: 's1',
    title: '👥 Pression des amis',
    desc: 'Tes amis veulent que tu sortes jouer au lieu de finir tes devoirs.',
    analysis: [
      '1. Reconnais la pression: "Je comprends que vous voulez que je vienne"',
      '2. Affirme ta limite: "J\'ai un devoir important à finir d\'abord"',
      '3. Propose une alternative: "Je serai libre dans 45 minutes"',
      '4. Tiens ta position avec calme et confiance',
    ],
  },
  {
    id: 's2',
    title: '📱 Distraction numérique',
    desc: 'Ton téléphone sonne sans arrêt pendant que tu étudies.',
    analysis: [
      '1. Mode avion activé pendant les sessions Pomodoro',
      '2. Téléphone dans une autre pièce ou retourné face vers le bas',
      '3. Utilise le temps de pause (5 min) pour vérifier les messages',
      '4. Rappelle-toi: 25 min de focus = 15 Rings + de la fierté',
    ],
  },
  {
    id: 's3',
    title: '😰 Pression de performance',
    desc: 'Tu as un test important demain et tu te sens stressé.',
    analysis: [
      '1. Mode Réparation activé: le stress est normal et utile',
      '2. Divise la révision en 3 blocs de 25 min (Pomodoro)',
      '3. Fais une liste de ce que TU SAIS déjà — c\'est plus long que tu penses!',
      '4. Rappelle-toi: l\'effort compte plus que la perfection',
    ],
  },
];

const quadrantConfig: Record<Quadrant, { label: string; subLabel: string; color: string; icon: string }> = {
  cc: { label: 'Corner Kick', subLabel: 'Urgent + Important', color: 'var(--color-danger)', icon: '🚨' },
  ent: { label: 'Entraînement', subLabel: 'Important + Non urgent', color: 'var(--color-primary)', icon: '⚽' },
  pl: { label: 'Passe Latérale', subLabel: 'Urgent + Non important', color: 'var(--color-secondary)', icon: '📋' },
  hj: { label: 'Hors-jeu', subLabel: 'Non urgent + Non important', color: 'var(--text-muted)', icon: '🚫' },
};

export function Phase1() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [tab, setTab] = useState<Tab>('tactics');
  const [newTask, setNewTask] = useState('');
  const [targetQ, setTargetQ] = useState<Quadrant>('ent');
  const [openScenario, setOpenScenario] = useState<string | null>(null);
  const [declaration, setDeclaration] = useState(state.declaration || '');
  const [decSaved, setDecSaved] = useState(!!state.declaration);

  function addTask() {
    if (!newTask.trim()) return;
    const task = { id: `task_${Date.now()}`, text: newTask.trim(), quadrant: targetQ, completed: false };
    setState({ ...state, eisenhowerTasks: [...state.eisenhowerTasks, task] });
    setNewTask('');
  }

  function completeTask(id: string) {
    const task = state.eisenhowerTasks.find((t) => t.id === id);
    if (!task || task.completed) return;
    const updated = state.eisenhowerTasks.map((t) => t.id === id ? { ...t, completed: true } : t);
    let newState = { ...state, eisenhowerTasks: updated };
    if (task.quadrant === 'cc') {
      newState = addRings(newState, 5);
      addNotification('+5 Rings 💍 — Corner Kick complété!', 'rings');
    }
    setState(newState);
  }

  function toggleRoutine(blockId: string) {
    const key = `${new Date().toISOString().split('T')[0]}_${blockId}`;
    const updated = { ...state.routineCompletions, [key]: !state.routineCompletions[key] };
    setState({ ...state, routineCompletions: updated });
  }

  function isRoutineDone(blockId: string) {
    const key = `${new Date().toISOString().split('T')[0]}_${blockId}`;
    return !!state.routineCompletions[key];
  }

  function isFullDayDone() {
    return routineBlocks.every((b) => isRoutineDone(b.id));
  }

  function handleFullDay() {
    if (!isFullDayDone() || state.completedActivities.includes('fullday_' + new Date().toISOString().split('T')[0])) return;
    const key = 'fullday_' + new Date().toISOString().split('T')[0];
    const newState = addRings({ ...state, completedActivities: [...state.completedActivities, key] }, 25);
    setState(newState);
    addNotification('+25 Rings 💍 — Journée complète!', 'rings');
  }

  function activateHabit(habit: typeof availableHabits[0]) {
    if (state.habits.length >= 3 || state.habits.find((h) => h.id === habit.id)) return;
    setState({ ...state, habits: [...state.habits, { id: habit.id, name: habit.name, streak: 0, lastCompleted: '' }] });
  }

  function completeHabit(habitId: string) {
    const today = new Date().toISOString().split('T')[0];
    const habit = state.habits.find((h) => h.id === habitId);
    if (!habit || habit.lastCompleted === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const newStreak = habit.lastCompleted === yesterday ? habit.streak + 1 : 1;
    let rings = 2;
    let msg = '+2 Rings 💍 — Habitude maintenue!';
    if (newStreak === 3) { rings = 10; msg = '+10 Rings 💍 — 3 jours de streak!'; }
    if (newStreak === 7) { rings = 25; msg = '+25 Rings 💍 — 7 jours de streak!'; }
    if (newStreak === 14) { rings = 50; msg = '+50 Rings 💍 — 14 jours de streak!'; }
    if (newStreak === 30) { rings = 100; msg = '+100 Rings 💍 — 30 jours de streak!'; }
    const updatedHabits = state.habits.map((h) => h.id === habitId ? { ...h, streak: newStreak, lastCompleted: today } : h);
    const newState = addRings({ ...state, habits: updatedHabits }, rings);
    setState(newState);
    addNotification(msg, 'rings');
  }

  function practiceScenario(id: string) {
    if (state.scenariosCompleted.includes(id)) return;
    const newState = addRings({ ...state, scenariosCompleted: [...state.scenariosCompleted, id] }, 10);
    setState(newState);
    addNotification('+10 Rings 💍 — Scénario pratiqué!', 'rings');
  }

  function saveDeclaration() {
    if (!declaration.trim()) return;
    const newState = state.completedActivities.includes('declaration')
      ? { ...state, declaration: declaration.trim() }
      : addRings({ ...state, declaration: declaration.trim(), completedActivities: [...state.completedActivities, 'declaration'] }, 15);
    setState(newState);
    setDecSaved(true);
    if (!state.completedActivities.includes('declaration')) addNotification('+15 Rings 💍 — Déclaration créée!', 'rings');
  }

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'tactics', label: 'Tactiques', icon: '🎯' },
    { id: 'routine', label: 'Routine', icon: '⏰' },
    { id: 'habits', label: 'Habitudes', icon: '🔥' },
    { id: 'frontieres', label: 'Frontières', icon: '🛡️' },
    { id: 'declaration', label: 'Déclaration', icon: '📜' },
  ];

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <div className="overdrive-title" style={{ fontSize: '1.5rem' }}>PHASE 1</div>
        <div style={{ color: 'var(--text-muted)' }}>Organisation & Priorités</div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--bg-border)', marginBottom: '1.25rem', overflowX: 'auto' }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '0.6rem 0.75rem',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: tab === t.id ? 'var(--color-primary)' : 'var(--text-muted)',
              borderBottom: tab === t.id ? '2px solid var(--color-primary)' : '2px solid transparent',
              fontWeight: tab === t.id ? 700 : 400,
              whiteSpace: 'nowrap',
              fontFamily: 'inherit',
              fontSize: '0.85rem',
            }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Tactics Tab */}
      {tab === 'tactics' && (
        <div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <input
                className="input-field"
                style={{ flex: 1, minWidth: '150px' }}
                placeholder="Nouvelle tâche..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') addTask(); }}
              />
              <select
                value={targetQ}
                onChange={(e) => setTargetQ(e.target.value as Quadrant)}
                style={{ background: 'var(--bg-border)', border: '1px solid #2a2a3e', color: 'var(--text-primary)', padding: '0.5rem', borderRadius: '8px', fontFamily: 'inherit' }}
              >
                <option value="cc">Corner Kick</option>
                <option value="ent">Entraînement</option>
                <option value="pl">Passe Latérale</option>
                <option value="hj">Hors-jeu</option>
              </select>
              <button className="btn-primary" onClick={addTask} style={{ padding: '0.5rem 1rem' }}>
                + Ajouter
              </button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {(['cc', 'ent', 'pl', 'hj'] as Quadrant[]).map((q) => {
              const conf = quadrantConfig[q];
              const tasks = state.eisenhowerTasks.filter((t) => t.quadrant === q);
              return (
                <div key={q} className="card" style={{ border: `1px solid ${conf.color}40` }}>
                  <div style={{ color: conf.color, fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                    {conf.icon} {conf.label}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginBottom: '0.75rem' }}>{conf.subLabel}</div>
                  {tasks.length === 0 ? (
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontStyle: 'italic' }}>Aucune tâche</div>
                  ) : (
                    tasks.map((task) => (
                      <div key={task.id} style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem',
                        opacity: task.completed ? 0.5 : 1,
                      }}>
                        <button
                          onClick={() => completeTask(task.id)}
                          style={{
                            width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
                            background: task.completed ? conf.color : 'var(--bg-border)',
                            border: `1px solid ${conf.color}`,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.6rem', color: '#000',
                          }}
                        >
                          {task.completed ? '✓' : ''}
                        </button>
                        <span style={{
                          fontSize: '0.8rem', flex: 1,
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: 'var(--text-primary)',
                        }}>
                          {task.text}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: '0.75rem', color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center' }}>
            💡 Compléter un Corner Kick = +5 Rings
          </div>
        </div>
      )}

      {/* Routine Tab */}
      {tab === 'routine' && (
        <div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>📅 Ma Routine Journalière</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Coche chaque bloc au fur et à mesure. Journée complète = +25 Rings!
            </div>
            {routineBlocks.map((block) => {
              const done = isRoutineDone(block.id);
              return (
                <div
                  key={block.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.6rem 0', borderBottom: '1px solid var(--bg-border)',
                    opacity: done ? 0.6 : 1,
                  }}
                >
                  <button
                    onClick={() => toggleRoutine(block.id)}
                    style={{
                      width: '22px', height: '22px', borderRadius: '4px', flexShrink: 0,
                      background: done ? 'var(--color-success)' : 'var(--bg-border)',
                      border: `1px solid ${done ? 'var(--color-success)' : 'var(--bg-border)'}`,
                      cursor: 'pointer', color: '#000', fontWeight: 700, fontSize: '0.8rem',
                    }}
                  >
                    {done ? '✓' : ''}
                  </button>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', minWidth: '35px' }}>{block.time}</span>
                  <span style={{ color: done ? 'var(--text-muted)' : 'var(--text-primary)', fontSize: '0.9rem', textDecoration: done ? 'line-through' : 'none' }}>
                    {block.label}
                  </span>
                </div>
              );
            })}
          </div>
          <button
            className={isFullDayDone() && !state.completedActivities.includes('fullday_' + new Date().toISOString().split('T')[0]) ? 'btn-success' : 'btn-disabled'}
            style={{ width: '100%' }}
            onClick={handleFullDay}
          >
            ✅ Journée complète! (+25 Rings)
          </button>
        </div>
      )}

      {/* Habits Tab */}
      {tab === 'habits' && (
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Active jusqu'à 3 habitudes. Maintiens-les chaque jour pour accumuler des bonus!
          </div>
          {state.habits.length < 3 && (
            <div className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.9rem' }}>+ Ajouter une habitude:</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {availableHabits
                  .filter((h) => !state.habits.find((sh) => sh.id === h.id))
                  .map((h) => (
                    <button
                      key={h.id}
                      onClick={() => activateHabit(h)}
                      style={{
                        background: 'var(--bg-border)', border: '1px solid var(--bg-border)',
                        color: 'var(--text-primary)', padding: '0.5rem 0.75rem', borderRadius: '8px',
                        cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
                      }}
                    >
                      {h.name}
                    </button>
                  ))}
              </div>
            </div>
          )}
          {state.habits.map((habit) => {
            const today = new Date().toISOString().split('T')[0];
            const doneToday = habit.lastCompleted === today;
            return (
              <div key={habit.id} className="card" style={{ marginBottom: '0.75rem', border: doneToday ? '1px solid var(--color-success)' : '1px solid var(--bg-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{habit.name}</div>
                    <div style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>🔥 Streak: {habit.streak} jour{habit.streak !== 1 ? 's' : ''}</div>
                  </div>
                  {doneToday ? (
                    <div className="badge badge-success">✅ Fait!</div>
                  ) : (
                    <button className="btn-success" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }} onClick={() => completeHabit(habit.id)}>
                      Complété!
                    </button>
                  )}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Bonus: 3j→+10💍 · 7j→+25💍 · 14j→+50💍 · 30j→+100💍
                </div>
              </div>
            );
          })}
          {state.habits.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
              Sélectionne des habitudes ci-dessus pour commencer!
            </div>
          )}
        </div>
      )}

      {/* Frontières Tab */}
      {tab === 'frontieres' && (
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Analyse ces situations avec Mechanix pour apprendre à poser tes frontières.
          </div>
          {scenarios.map((sc) => (
            <div key={sc.id} className="card" style={{ marginBottom: '1rem', border: openScenario === sc.id ? '1px solid var(--color-primary)' : '1px solid var(--bg-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{sc.title}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{sc.desc}</div>
                </div>
                {state.scenariosCompleted.includes(sc.id) && <div className="badge badge-success">✅</div>}
              </div>
              <button
                className="btn-ghost"
                style={{ marginBottom: openScenario === sc.id ? '0.75rem' : 0, fontSize: '0.85rem' }}
                onClick={() => setOpenScenario(openScenario === sc.id ? null : sc.id)}
              >
                🤖 Analyser avec Mechanix
              </button>
              {openScenario === sc.id && (
                <div>
                  <div style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: '8px', padding: '0.75rem', marginBottom: '0.75rem' }}>
                    {sc.analysis.map((step, i) => (
                      <div key={i} style={{ color: 'var(--text-primary)', fontSize: '0.875rem', marginBottom: '0.35rem' }}>{step}</div>
                    ))}
                  </div>
                  {!state.scenariosCompleted.includes(sc.id) && (
                    <button className="btn-success" style={{ fontSize: '0.85rem' }} onClick={() => practiceScenario(sc.id)}>
                      ✅ J'ai pratiqué ce scénario (+10 Rings)
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Declaration Tab */}
      {tab === 'declaration' && (
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Écris ta déclaration personnelle OVERDRIVE. C'est ton engagement envers toi-même.
          </div>
          {!decSaved ? (
            <div className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>📜 Ma Déclaration Overdrive</div>
              <textarea
                className="input-field"
                style={{ minHeight: '150px', resize: 'vertical' }}
                placeholder="Ex: Moi, [ton nom], je m'engage à donner le meilleur de moi-même chaque jour. Je suis un agent OVERDRIVE et rien ne m'arrête. Mon robot Mechanix et moi allons..."
                value={declaration}
                onChange={(e) => setDeclaration(e.target.value)}
              />
            </div>
          ) : (
            <div className="card" style={{ marginBottom: '1rem', border: '1px solid var(--color-secondary)', background: 'rgba(255,215,0,0.03)' }}>
              <div style={{ fontWeight: 700, color: 'var(--color-secondary)', marginBottom: '0.75rem' }}>📜 Ma Déclaration Overdrive</div>
              <div style={{ color: 'var(--text-primary)', lineHeight: 1.6, fontStyle: 'italic' }}>{state.declaration}</div>
              <button className="btn-ghost" style={{ marginTop: '0.75rem', fontSize: '0.8rem' }} onClick={() => setDecSaved(false)}>
                ✏️ Modifier
              </button>
            </div>
          )}
          {!decSaved && (
            <button className="btn-secondary" style={{ width: '100%' }} onClick={saveDeclaration} disabled={!declaration.trim()}>
              💾 Sauvegarder ma déclaration (+15 Rings)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
