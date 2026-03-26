import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';

interface Challenge {
  level: number;
  title: string;
  subtitle: string;
  icon: string;
  rings: number;
  description: string;
  code?: string;
  link?: string;
}

const challenges: Challenge[] = [
  {
    level: 1,
    title: 'Scratch — Sonic qui collecte des Rings',
    subtitle: 'Niveau Débutant',
    icon: '🐱',
    rings: 50,
    description: `Crée un jeu Scratch où Sonic se déplace et collecte des anneaux dorés.

Étapes pseudo-code:
1. Crée un sprite "Sonic" avec des costumes
2. Programme les touches flèches pour le déplacer
3. Crée des sprites "Ring" (cercles dorés) éparpillés
4. Quand Sonic touche un Ring → +1 au score, Ring disparaît
5. Affiche le score dans le coin
6. Ajoute une musique ou son de collecte`,
    link: 'https://scratch.mit.edu',
  },
  {
    level: 2,
    title: 'Scratch — Jeu de soccer avec score',
    subtitle: 'Niveau Intermédiaire',
    icon: '⚽',
    rings: 75,
    description: `Crée un mini-jeu de soccer dans Scratch avec compteur de score.

Étapes pseudo-code:
1. Arrière-plan = terrain de soccer vert
2. Sprite "Balle" qui se déplace et rebondit
3. Sprite "Joueur" contrôlé avec les touches
4. But en haut ou en bas (bandes colorées)
5. Si balle entre dans le but → +1 score, balle repart au centre
6. Timer de 60 secondes
7. Message de fin avec score final`,
    link: 'https://scratch.mit.edu',
  },
  {
    level: 3,
    title: 'Python — Calculatrice de budget',
    subtitle: 'Intro Python',
    icon: '🐍',
    rings: 100,
    description: `Tape ce code Python dans n'importe quel éditeur (IDLE, Replit, Thonny) et exécute-le!`,
    code: '# Calculatrice Budget Overdrive\n'
      + 'revenu = float(input("Revenu mensuel ($): "))\n'
      + 'depenses = float(input("Depenses totales ($): "))\n'
      + 'epargne = revenu - depenses\n\n'
      + 'print("\\n=== RAPPORT BUDGET OVERDRIVE ===")\n'
      + 'print(f"Revenu:    ${revenu:.2f}")\n'
      + 'print(f"Depenses:  ${depenses:.2f}")\n'
      + 'print(f"Epargne:   ${epargne:.2f}")\n\n'
      + 'if revenu > 0:\n'
      + '    pourcentage = (epargne / revenu) * 100\n'
      + '    print(f"Tu epargnes {pourcentage:.1f}% de ton revenu!")\n\n'
      + '    if pourcentage >= 20:\n'
      + '        print("EXCELLENT! Tu es un maitre du budget!")\n'
      + '    elif pourcentage >= 10:\n'
      + '        print("Bien joue! Continue comme ca.")\n'
      + '    elif pourcentage > 0:\n'
      + '        print("Mode amelioration: vise 10% depargne.")\n'
      + '    else:\n'
      + '        print("Mode Reparation: tes depenses depassent ton revenu!")',
  },
  {
    level: 4,
    title: 'Python — Simulateur de robot',
    subtitle: 'Python Intermédiaire',
    icon: '🤖',
    rings: 125,
    description: `Programme un robot textuel en Python qui répond à des commandes!`,
    code: '# Simulateur Robot Mechanix\n'
      + 'class Robot:\n'
      + '    def __init__(self, nom):\n'
      + '        self.nom = nom\n'
      + '        self.energie = 100\n'
      + '        self.rings = 0\n'
      + '        self.niveau = 1\n\n'
      + '    def parler(self, message):\n'
      + '        print(f"[{self.nom}]: {message}")\n\n'
      + '    def collecter_ring(self):\n'
      + '        self.rings += 1\n'
      + '        self.energie -= 5\n'
      + '        self.parler(f"Ring collecte! Total: {self.rings}")\n'
      + '        if self.rings % 10 == 0:\n'
      + '            self.niveau += 1\n'
      + '            self.parler(f"NIVEAU UP! Niveau {self.niveau}!")\n\n'
      + '    def recharger(self):\n'
      + '        self.energie = 100\n'
      + '        self.parler("Energie rechargee a 100%!")\n\n'
      + '    def statut(self):\n'
      + '        print(f"\\n=== STATUT {self.nom.upper()} ===")\n'
      + '        print(f"Niveau: {self.niveau}")\n'
      + '        print(f"Rings: {self.rings}")\n'
      + '        print(f"Energie: {self.energie}%")\n\n'
      + '# Programme principal\n'
      + 'mechanix = Robot("Mechanix")\n'
      + 'mechanix.parler("Systeme initialise. Mode OVERDRIVE active!")\n\n'
      + 'print("\\nCommandes: ring, recharger, statut, quitter")\n'
      + 'while True:\n'
      + '    commande = input("\\nCommande: ").lower().strip()\n'
      + '    if commande == "ring":\n'
      + '        if mechanix.energie > 0:\n'
      + '            mechanix.collecter_ring()\n'
      + '        else:\n'
      + '            mechanix.parler("Energie insuffisante!")\n'
      + '    elif commande == "recharger":\n'
      + '        mechanix.recharger()\n'
      + '    elif commande == "statut":\n'
      + '        mechanix.statut()\n'
      + '    elif commande == "quitter":\n'
      + '        mechanix.parler("Mission terminee. A bientot, Agent!")\n'
      + '        break\n'
      + '    else:\n'
      + '        mechanix.parler("Commande non reconnue. Essaie: ring, recharger, statut")',
  },
  {
    level: 5,
    title: 'Python + TinkerCAD — Robot connecté',
    subtitle: 'Projet Avancé',
    icon: '🏭',
    rings: 150,
    description: 'Projet avance: combine Python ET TinkerCAD pour creer un robot physique simule.\n\n'
      + 'Partie 1 — TinkerCAD:\n'
      + '1. Va sur tinkercad.com et cree un compte\n'
      + '2. Concois un bras robotique simple (3 pieces)\n'
      + '3. Exporte le design en .STL pour impression 3D\n\n'
      + 'Partie 2 — Python (Circuit Python/TinkerCAD):\n'
      + '1. Dans TinkerCAD > Circuits, cree un Arduino\n'
      + '2. Connecte 3 LEDs (rouge, jaune, verte)\n'
      + '3. Programme: LED verte = ring collecte, jaune = attente, rouge = erreur\n'
      + '4. Ajoute un bouton physique pour "collecter un ring"\n\n'
      + 'Objectif final: quand tu appuies sur le bouton = LED verte s\'allume + ton score Python augmente!\n\n'
      + 'Ressources: tinkercad.com · docs.arduino.cc',
  },
];

export function CodeLab() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [expandedLevel, setExpandedLevel] = useState<number | null>(null);
  const [sharedLevels, setSharedLevels] = useState<number[]>([]);

  const unlocked = state.todayPomodoros >= 3 || state.powerUpActive || state.completedActivities.includes('codelab_unlocked');

  function handleComplete(level: number, rings: number) {
    const actId = `codelab_${level}`;
    if (state.completedActivities.includes(actId)) return;
    const newLevel = Math.max(state.codeLabLevel, level + 1);
    const newState = addRings({
      ...state,
      codeLabLevel: newLevel,
      completedActivities: [...state.completedActivities, actId],
    }, rings);
    setState(newState);
    addNotification(`+${rings} Rings 💍 — Code Lab niveau ${level} complété!`, 'rings');
  }

  function handleShare(level: number) {
    if (sharedLevels.includes(level)) return;
    setSharedLevels((prev) => [...prev, level]);
    const newState = addRings(state, 25);
    setState(newState);
    addNotification('+25 Rings 💍 — Code partagé!', 'rings');
  }

  function unlockWithPomodoro() {
    const newState = { ...state, completedActivities: [...state.completedActivities, 'codelab_unlocked'] };
    setState(newState);
    addNotification('Code Lab débloqué!', 'success');
  }

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      {/* Terminal header */}
      <div className="terminal" style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '0.2em', marginBottom: '0.25rem' }}>
          {'>'} CODE_LAB.exe
        </div>
        <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>Système de développement OVERDRIVE v1.0</div>
        <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
          Pomodoros aujourd'hui: <span style={{ color: '#ffd700' }}>{state.todayPomodoros}/3</span>
          {unlocked ? ' ✅ DÉBLOQUÉ' : ' 🔒 VERROUILLÉ'}
        </div>
      </div>

      {!unlocked ? (
        <div className="card" style={{ textAlign: 'center', border: '1px solid rgba(0,255,0,0.3)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>🔒</div>
          <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Code Lab Verrouillé</div>
          <div style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Complète <strong>{3 - state.todayPomodoros} session{3 - state.todayPomodoros !== 1 ? 's' : ''} Pomodoro</strong> pour débloquer le Code Lab aujourd'hui.
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1rem' }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{
                width: '20px', height: '20px', borderRadius: '50%',
                background: i <= state.todayPomodoros ? 'var(--color-success)' : 'var(--bg-border)',
                border: '1px solid var(--color-success)',
              }} />
            ))}
          </div>
          <button className="btn-ghost" onClick={unlockWithPomodoro} style={{ fontSize: '0.8rem' }}>
            Débloquer quand même (mode pratique)
          </button>
        </div>
      ) : (
        <div>
          {challenges.map((challenge) => {
            const isUnlocked = challenge.level <= state.codeLabLevel;
            const isCompleted = state.completedActivities.includes(`codelab_${challenge.level}`);
            const isExpanded = expandedLevel === challenge.level;
            const isShared = sharedLevels.includes(challenge.level);

            return (
              <div
                key={challenge.level}
                className="card"
                style={{
                  marginBottom: '0.75rem',
                  border: isCompleted ? '1px solid var(--color-success)' : isUnlocked ? '1px solid rgba(0,255,0,0.3)' : '1px solid var(--bg-border)',
                  opacity: isUnlocked ? 1 : 0.5,
                }}
              >
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: isUnlocked ? 'pointer' : 'default' }}
                  onClick={() => isUnlocked && setExpandedLevel(isExpanded ? null : challenge.level)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{challenge.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: isCompleted ? 'var(--color-success)' : 'var(--text-primary)' }}>
                        {isCompleted ? '✅ ' : isUnlocked ? '' : '🔒 '}
                        Niveau {challenge.level}: {challenge.title}
                      </div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{challenge.subtitle}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--color-secondary)', fontWeight: 700, fontSize: '0.85rem' }}>+{challenge.rings} 💍</span>
                    {isUnlocked && <span style={{ color: 'var(--text-muted)' }}>{isExpanded ? '▲' : '▼'}</span>}
                  </div>
                </div>

                {isExpanded && isUnlocked && (
                  <div style={{ marginTop: '1rem' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6, whiteSpace: 'pre-line', marginBottom: '1rem' }}>
                      {challenge.description}
                    </p>
                    {challenge.code && (
                      <div className="terminal" style={{ marginBottom: '1rem', fontSize: '0.8rem', whiteSpace: 'pre', overflowX: 'auto', lineHeight: 1.5 }}>
                        {challenge.code}
                      </div>
                    )}
                    {challenge.link && (
                      <a href={challenge.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontSize: '0.85rem', display: 'block', marginBottom: '0.75rem' }}>
                        🔗 Ouvrir {challenge.link}
                      </a>
                    )}
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {!isCompleted ? (
                        <button
                          className="btn-success"
                          style={{ fontSize: '0.85rem' }}
                          onClick={() => handleComplete(challenge.level, challenge.rings)}
                        >
                          ✅ J'ai complété ce projet (+{challenge.rings} Rings)
                        </button>
                      ) : (
                        <div className="badge badge-success">✅ Complété!</div>
                      )}
                      {isCompleted && !isShared && (
                        <button
                          className="btn-ghost"
                          style={{ fontSize: '0.85rem' }}
                          onClick={() => handleShare(challenge.level)}
                        >
                          🔗 Partager mon code (+25 Rings)
                        </button>
                      )}
                      {isShared && <div className="badge badge-primary">🔗 Partagé! +25 Rings</div>}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
