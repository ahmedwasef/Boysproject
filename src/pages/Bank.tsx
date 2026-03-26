import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addCredits, spendCredits } from '../store/gameState';

interface ShopItem {
  id: string;
  name: string;
  cost: number;
  icon: string;
  desc: string;
  stateKey?: string;
}

const shopItems: ShopItem[] = [
  { id: 'powerup', name: 'Power-Up Concentration', cost: 20, icon: '⚡', desc: '+10% Rings pendant 1 journée' },
  { id: 'equipment', name: 'Équipement pour Mechanix', cost: 50, icon: '🔧', desc: 'Amélioration visuelle de ton robot' },
  { id: 'soccer_boost', name: 'Booster de Soccer', cost: 30, icon: '⚽', desc: 'Avantage pour le prochain match' },
  { id: 'blueprint', name: 'Blueprint 3D', cost: 75, icon: '📐', desc: 'Débloque un nouveau blueprint d\'impression' },
  { id: 'code_bonus', name: 'Défi de Code Bonus', cost: 40, icon: '💻', desc: 'Accès au Code Lab sans Pomodoros' },
  { id: 'insurance', name: 'Assurance Anti-perte', cost: 25, icon: '🛡️', desc: 'Protection des Rings pendant 3 jours' },
];

const financeLesson = [
  {
    title: '💼 Budgéter',
    icon: '📊',
    text: 'Un budget est un plan pour tes ressources. Tu décides combien tu veux dépenser, économiser et investir AVANT de le faire. En faisant ça, tu restes en contrôle de tes finances.',
    quiz: { q: 'Pourquoi faire un budget?', options: ['Pour dépenser plus', 'Pour planifier ses ressources', 'Pour éviter le travail'], correct: 1 },
  },
  {
    title: '🏦 Épargner',
    icon: '💰',
    text: 'Épargner = mettre de l\'argent de côté pour plus tard. La règle des 10% dit: mets toujours 10% de ce que tu reçois dans ton épargne. Même 1$ économisé aujourd\'hui devient plus demain.',
    quiz: { q: 'Quelle règle t\'aide à épargner régulièrement?', options: ['Règle des 50%', 'Règle des 10%', 'Règle des 1%'], correct: 1 },
  },
  {
    title: '📈 Retour sur investissement',
    icon: '🚀',
    text: 'Un investissement est quand tu dépenses maintenant pour gagner plus tard. Ex: acheter un Power-Up (+20 crédits) pour gagner +10% de Rings, donc tu récupères ton investissement en quelques sessions.',
    quiz: { q: 'Un investissement signifie?', options: ['Dépenser pour dépenser', 'Dépenser pour gagner plus tard', 'Économiser sans dépenser'], correct: 1 },
  },
];

const earnWays = [
  { label: 'Compléter une session Pomodoro', rings: 5, credits: 1 },
  { label: 'Finir un défi académique', rings: 15, credits: 3 },
  { label: 'Victoire au soccer', rings: 30, credits: 5 },
  { label: 'Maintenir une habitude (7 jours)', rings: 25, credits: 5 },
  { label: 'Compléter le Code Lab niveau', rings: 50, credits: 10 },
  { label: 'Journée de routine complète', rings: 25, credits: 5 },
];

export function Bank() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [openLesson, setOpenLesson] = useState<number | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<Record<number, number>>({});

  function handleBuy(item: ShopItem) {
    if (state.credits < item.cost) {
      addNotification('Crédits insuffisants!', 'error');
      return;
    }
    let newState = spendCredits(state, item.cost);
    if (item.id === 'powerup') newState = { ...newState, powerUpActive: true, powerUpDaysLeft: 1 };
    if (item.id === 'insurance') newState = { ...newState, insuranceActive: true, insuranceDaysLeft: 3 };
    if (item.id === 'blueprint') newState = { ...newState, unlockedBlueprints: [...newState.unlockedBlueprints, `blueprint_shop_${Date.now()}`] };
    setState(newState);
    addNotification(`Acheté: ${item.name}! -${item.cost} crédits`, 'success');
  }

  function earnCredits() {
    const newState = addCredits(state, 10);
    setState(newState);
    addNotification('+10 Crédits 💰', 'success');
  }

  function handleLessonQuiz(lessonIdx: number, answerIdx: number) {
    setQuizAnswer((prev) => ({ ...prev, [lessonIdx]: answerIdx }));
    const lesson = financeLesson[lessonIdx];
    if (answerIdx === lesson.quiz.correct) {
      addNotification('+5 Crédits 💰 — Bonne réponse!', 'success');
      const newState = addCredits(state, 5);
      setState(newState);
    }
  }

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <div className="overdrive-title" style={{ fontSize: '1.5rem' }}>BANQUE</div>
        <div style={{ color: 'var(--text-muted)' }}>Gestion Financière Overdrive</div>
      </div>

      {/* Balance */}
      <div className="card-glow" style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.25rem' }}>💰</div>
        <div style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--color-secondary)' }}>{state.credits}</div>
        <div style={{ color: 'var(--text-muted)' }}>Crédits Overdrive</div>
        <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <span style={{ color: 'var(--color-secondary)', fontWeight: 700 }}>💍 {state.rings}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Rings (monnaie secondaire)</span>
        </div>
      </div>

      {/* Earn section */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>📥 Comment gagner des crédits</div>
        {earnWays.map((way, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid var(--bg-border)', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>{way.label}</span>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <span style={{ color: 'var(--color-secondary)' }}>+{way.credits} 💰</span>
            </div>
          </div>
        ))}
        <button className="btn-success" style={{ width: '100%', marginTop: '1rem', fontSize: '0.85rem' }} onClick={earnCredits}>
          ✅ Réclamer des crédits bonus (+10)
        </button>
      </div>

      {/* Shop */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        🛒 BOUTIQUE
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
        {shopItems.map((item) => {
          const canAfford = state.credits >= item.cost;
          const isActive = (item.id === 'powerup' && state.powerUpActive) || (item.id === 'insurance' && state.insuranceActive);
          return (
            <div
              key={item.id}
              className="card"
              style={{
                border: isActive ? '1px solid var(--color-success)' : canAfford ? '1px solid var(--bg-border)' : '1px solid var(--bg-border)',
                opacity: canAfford || isActive ? 1 : 0.6,
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{item.name}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.75rem' }}>{item.desc}</div>
              {isActive ? (
                <div className="badge badge-success">✅ Actif</div>
              ) : (
                <button
                  className={canAfford ? 'btn-secondary' : 'btn-disabled'}
                  style={{ width: '100%', fontSize: '0.85rem' }}
                  onClick={() => handleBuy(item)}
                  disabled={!canAfford}
                >
                  {item.cost} 💰 Acheter
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Finance lessons */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        📚 MINI-LEÇONS FINANCIÈRES
      </h3>
      {financeLesson.map((lesson, i) => (
        <div key={i} className="card" style={{ marginBottom: '0.75rem' }}>
          <div
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
            onClick={() => setOpenLesson(openLesson === i ? null : i)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.5rem' }}>{lesson.icon}</span>
              <div style={{ fontWeight: 700 }}>{lesson.title}</div>
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>{openLesson === i ? '▲' : '▼'}</span>
          </div>
          {openLesson === i && (
            <div style={{ marginTop: '0.75rem' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>{lesson.text}</p>
              <div style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: '8px', padding: '0.75rem' }}>
                <div style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Quiz: {lesson.quiz.q}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {lesson.quiz.options.map((opt, j) => {
                    const answered = quizAnswer[i] !== undefined;
                    let color = 'var(--text-muted)';
                    let bg = 'var(--bg-border)';
                    if (answered) {
                      if (j === lesson.quiz.correct) { color = 'var(--color-success)'; bg = 'rgba(0,255,136,0.1)'; }
                      else if (j === quizAnswer[i] && j !== lesson.quiz.correct) { color = 'var(--color-danger)'; bg = 'rgba(255,68,102,0.1)'; }
                    }
                    return (
                      <button
                        key={j}
                        disabled={answered}
                        onClick={() => handleLessonQuiz(i, j)}
                        style={{ background: bg, border: '1px solid transparent', color, padding: '0.4rem 0.75rem', borderRadius: '6px', cursor: answered ? 'default' : 'pointer', textAlign: 'left', fontFamily: 'inherit', fontSize: '0.85rem' }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizAnswer[i] === lesson.quiz.correct && (
                  <div style={{ color: 'var(--color-success)', fontSize: '0.8rem', marginTop: '0.5rem' }}>✅ Correct! +5 Crédits gagnés!</div>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
