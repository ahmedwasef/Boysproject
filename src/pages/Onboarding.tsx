import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';

type ProfileType = 'speedrunner' | 'explorer' | 'competitor' | 'strategist';

const quizQuestions = [
  {
    q: 'Dans Sonic, tu préfères...',
    options: [
      { label: 'A) Foncer à toute vitesse vers la fin', value: 'speedrunner' },
      { label: 'B) Explorer chaque recoin de la map', value: 'explorer' },
      { label: 'C) Battre le record du monde', value: 'competitor' },
      { label: 'D) Trouver la meilleure route', value: 'strategist' },
    ],
  },
  {
    q: 'Au soccer, tu joues...',
    options: [
      { label: 'A) Attaquant — je marque!', value: 'speedrunner' },
      { label: 'B) Milieu — je vois tout le terrain', value: 'explorer' },
      { label: 'C) Défenseur — je protège', value: 'competitor' },
      { label: 'D) Gardien — je lis le jeu', value: 'strategist' },
    ],
  },
  {
    q: 'Pour apprendre quelque chose de nouveau, tu...',
    options: [
      { label: 'A) Tu essaies directement', value: 'speedrunner' },
      { label: 'B) Tu observes d\'abord', value: 'explorer' },
      { label: 'C) Tu lis les instructions', value: 'competitor' },
      { label: 'D) Tu poses des questions', value: 'strategist' },
    ],
  },
  {
    q: 'Face à un gros défi scolaire, tu...',
    options: [
      { label: 'A) Tu fonces sans réfléchir', value: 'speedrunner' },
      { label: 'B) Tu planifies tout d\'abord', value: 'explorer' },
      { label: 'C) Tu demandes de l\'aide', value: 'competitor' },
      { label: 'D) Tu analyses le problème', value: 'strategist' },
    ],
  },
];

const profileDescriptions: Record<ProfileType, { title: string; desc: string; emoji: string }> = {
  speedrunner: { title: 'Speedrunner', desc: 'Tu agis vite et fort. Tu es fait pour les défis rapides et les victories éclair!', emoji: '⚡' },
  explorer: { title: 'Explorateur', desc: 'Tu cherches, tu découvres. Chaque sujet est une nouvelle map à explorer!', emoji: '🗺️' },
  competitor: { title: 'Compétiteur', desc: 'Tu vises le top. La rivalité te pousse à toujours t\'améliorer!', emoji: '🏆' },
  strategist: { title: 'Stratège', desc: 'Tu penses avant d\'agir. Tes plans sont infaillibles. Tu es le cerveau de l\'équipe!', emoji: '🧠' },
};

const robotColors = [
  { color: '#00d4ff', label: 'Cyan Électrique' },
  { color: '#ffd700', label: 'Or Solaire' },
  { color: '#9d4edd', label: 'Violet Plasma' },
  { color: '#00ff88', label: 'Vert Néon' },
  { color: '#ff4466', label: 'Rouge Fusion' },
  { color: '#ff8800', label: 'Orange Turbo' },
];

const traits = [
  { id: 'calculateur', label: '🧮 Calculateur', desc: 'Précis et logique. Il analyse tout.' },
  { id: 'rapide', label: '⚡ Rapide', desc: 'Ultra-réactif. Toujours prêt à l\'action.' },
  { id: 'protecteur', label: '🛡️ Protecteur', desc: 'Loyal et fiable. Il veille sur toi.' },
  { id: 'createur', label: '🎨 Créateur', desc: 'Inventif. Il trouve des solutions inédites.' },
];

const signatures = [
  'Données traitées. Mission activée.',
  'Ensemble on dépasse toutes les limites!',
  'Erreurs analysées. Victoire calculée.',
  'Le futur appartient aux agents OVERDRIVE.',
];

const equipments = [
  { id: 'scanner', label: '📡 Scanner holographique', desc: 'Analyse tes performances en temps réel.' },
  { id: 'booster', label: '🚀 Booster de vitesse', desc: 'Double l\'élan dans les missions urgentes.' },
  { id: 'shield', label: '🛡️ Bouclier anti-perte', desc: 'Protège tes Rings les jours difficiles.' },
  { id: 'lens', label: '🔬 Loupe académique', desc: 'Booste la clarté pendant les révisions.' },
];

export function Onboarding() {
  const { state, setState, addNotification } = useContext(AppContext);
  const navigate = useNavigate();
  const [step, setStep] = useState(state.onboardingStep || 0);
  const [playerName, setPlayerName] = useState(state.player.name || '');
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [profileResult, setProfileResult] = useState<ProfileType | null>(state.player.profileType);
  const [showProfile, setShowProfile] = useState(false);
  const [robotName, setRobotName] = useState(state.robot.name || 'Mechanix');
  const [robotColor, setRobotColor] = useState(state.robot.color || '#00d4ff');
  const [robotTrait, setRobotTrait] = useState(state.robot.trait || '');
  const [robotSignature, setRobotSignature] = useState(state.robot.signature || '');
  const [robotEquip, setRobotEquip] = useState(state.robot.equipment || '');
  const [teamName, setTeamName] = useState(state.soccer.teamName || '');
  const [teamColor1, setTeamColor1] = useState(state.soccer.colors[0] || '#00d4ff');
  const [teamColor2, setTeamColor2] = useState(state.soccer.colors[1] || '#ffd700');
  const [teamSlogan, setTeamSlogan] = useState(state.soccer.slogan || '');
  const [stadium, setStadium] = useState(state.soccer.stadium || '');
  const [objective, setObjective] = useState({ je_veux: '', je_vais: '', comment: '', minimum: '' });
  const [typewriterText, setTypewriterText] = useState('');
  const fullText = 'Identification requise. Comment dois-je t\'appeler, Partenaire?';

  useEffect(() => {
    if (step === 0) {
      setTypewriterText('');
      let i = 0;
      const iv = setInterval(() => {
        if (i < fullText.length) {
          setTypewriterText(fullText.slice(0, i + 1));
          i++;
        } else clearInterval(iv);
      }, 40);
      return () => clearInterval(iv);
    }
  }, [step]);

  function earnRings(amount: number, msg: string) {
    const newState = addRings(state, amount);
    setState(newState);
    addNotification(`+${amount} Rings 💍`, 'rings');
    addNotification(msg, 'success');
  }

  function goNext() {
    setStep((s) => {
      const next = s + 1;
      setState({ ...state, onboardingStep: next });
      return next;
    });
  }

  function scoreQuiz(answers: string[]): ProfileType {
    const counts: Record<string, number> = {};
    answers.forEach((a) => { counts[a] = (counts[a] || 0) + 1; });
    return (Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as ProfileType);
  }

  function handleQuizAnswer(value: string) {
    const newAnswers = [...quizAnswers, value];
    setQuizAnswers(newAnswers);
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep((q) => q + 1);
    } else {
      const profile = scoreQuiz(newAnswers);
      setProfileResult(profile);
      setShowProfile(true);
      const newState = addRings({ ...state, player: { ...state.player, profileType: profile } }, 20);
      setState({ ...newState, onboardingStep: step });
      addNotification('+20 Rings 💍', 'rings');
    }
  }

  function handleMechanixDone() {
    if (!robotTrait || !robotSignature || !robotEquip) return;
    const newState = addRings({
      ...state,
      robot: { ...state.robot, name: robotName, color: robotColor, trait: robotTrait, signature: robotSignature, equipment: robotEquip },
    }, 30);
    setState(newState);
    addNotification('+30 Rings 💍 — Robot configuré!', 'rings');
    goNext();
  }

  function handleSoccerDone() {
    if (!teamName || !teamSlogan || !stadium) return;
    const newState = addRings({
      ...state,
      soccer: { ...state.soccer, teamName, colors: [teamColor1, teamColor2], slogan: teamSlogan, stadium },
    }, 10);
    setState(newState);
    addNotification('+10 Rings 💍 — Équipe créée!', 'rings');
    goNext();
  }

  function handleObjectiveDone() {
    if (!objective.je_veux || !objective.je_vais) return;
    const declaration = `Je veux ${objective.je_veux}. Je vais ${objective.je_vais}. Je saurai que j'ai réussi quand ${objective.comment}. Au minimum, ${objective.minimum}.`;
    const newState = addRings({ ...state, declaration }, 10);
    setState(newState);
    addNotification('+10 Rings 💍 — Objectif défini!', 'rings');
    goNext();
  }

  function handleComplete() {
    const newState = addRings({ ...state, phase0Completed: true, currentPhase: 1, onboardingStep: 7 }, 5);
    setState(newState);
    addNotification('+5 Rings 💍 — Bienvenue dans OVERDRIVE!', 'rings');
    navigate('/dashboard');
  }

  const completedSteps = [
    { label: `Profil: ${profileDescriptions[profileResult!]?.title || ''}`, done: !!profileResult },
    { label: `Robot: ${robotName}`, done: !!robotTrait },
    { label: `Équipe: ${teamName}`, done: !!teamName && !!teamSlogan },
    { label: 'Premier objectif défini', done: !!objective.je_veux },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>

      {/* Step 0: Welcome */}
      {step === 0 && (
        <div className="animate-fade-in" style={{ textAlign: 'center', maxWidth: '500px' }}>
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '5rem' }}>🤖</span>
          </div>
          <div className="overdrive-title animate-neon-flicker" style={{ marginBottom: '0.5rem' }}>OVERDRIVE</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', letterSpacing: '0.05em' }}>
            Dépasse tes limites, maîtrise ta vie
          </div>
          <div className="card" style={{ marginBottom: '2rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.5rem' }}>🤖</span>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.25rem' }}>MECHANIX PROTO</div>
                <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', minHeight: '2rem' }}>
                  {typewriterText}<span style={{ borderRight: '2px solid var(--color-primary)', animation: 'blink 0.7s step-end infinite', marginLeft: '2px' }}></span>
                </div>
              </div>
            </div>
          </div>
          <button className="btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem', width: '100%' }} onClick={goNext}>
            ⚡ ENGAGE MODE OVERDRIVE
          </button>
        </div>
      )}

      {/* Step 1: Name */}
      {step === 1 && (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '480px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '0.5rem', textAlign: 'center' }}>
            PHASE 0 · ÉTAPE 1/6
          </div>
          <h2 style={{ textAlign: 'center', color: 'var(--color-primary)', marginBottom: '0.5rem', fontWeight: 900 }}>
            🎯 MISSION BRIEFING
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Identification de l'Agent</p>
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🤖</span>
              <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                "Identification requise. Comment dois-je t'appeler, Partenaire?"
              </div>
            </div>
            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              Ton prénom ou pseudo:
            </label>
            <input
              className="input-field"
              placeholder="Ex: Alex, Shadow, Turbo..."
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              autoFocus
            />
          </div>
          <button
            className="btn-primary"
            style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
            onClick={() => {
              if (!playerName.trim()) return;
              setState({ ...state, player: { ...state.player, name: playerName.trim() }, onboardingStep: 2 });
              goNext();
            }}
            disabled={!playerName.trim()}
          >
            Continuer →
          </button>
        </div>
      )}

      {/* Step 2: Quiz */}
      {step === 2 && (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '480px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '0.5rem', textAlign: 'center' }}>
            PHASE 0 · ÉTAPE 2/6
          </div>
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '0.5rem', fontWeight: 900 }}>
            🎮 CALIBRATION DU SYSTÈME
          </h2>

          {!showProfile ? (
            <>
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Question {quizStep + 1} / {quizQuestions.length}
              </div>
              <div className="card" style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                  {quizQuestions[quizStep].q}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {quizQuestions[quizStep].options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleQuizAnswer(opt.value)}
                      style={{
                        background: 'var(--bg-border)',
                        border: '1px solid #2a2a3e',
                        color: 'var(--text-primary)',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: '0.95rem',
                        transition: 'all 0.2s',
                        fontFamily: 'inherit',
                      }}
                      onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.borderColor = 'var(--color-primary)'; (e.target as HTMLButtonElement).style.color = 'var(--color-primary)'; }}
                      onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.borderColor = '#2a2a3e'; (e.target as HTMLButtonElement).style.color = 'var(--text-primary)'; }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center' }}>
                {quizQuestions.map((_, i) => (
                  <div key={i} style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: i < quizStep ? 'var(--color-success)' : i === quizStep ? 'var(--color-secondary)' : 'var(--bg-border)',
                  }} />
                ))}
              </div>
            </>
          ) : profileResult && (
            <div className="animate-bounce-in">
              <div className="card" style={{ textAlign: 'center', border: '2px solid var(--color-secondary)', marginBottom: '1rem' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>{profileDescriptions[profileResult].emoji}</div>
                <div style={{ color: 'var(--color-secondary)', fontWeight: 900, fontSize: '1.4rem', marginBottom: '0.25rem' }}>
                  {profileDescriptions[profileResult].title}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>{profileDescriptions[profileResult].desc}</div>
                <div style={{ marginTop: '0.75rem', color: 'var(--color-primary)', fontSize: '0.85rem' }}>+20 Rings 💍 gagnés!</div>
              </div>
              <button className="btn-primary" style={{ width: '100%', padding: '1rem' }} onClick={goNext}>
                Parfait! Continuer →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Create Mechanix */}
      {step === 3 && (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '520px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '0.5rem', textAlign: 'center' }}>
            PHASE 0 · ÉTAPE 3/6
          </div>
          <h2 style={{ textAlign: 'center', color: 'var(--color-robot)', marginBottom: '0.5rem', fontWeight: 900 }}>
            🤖 ASSEMBLAGE DU ROBOT COMPAGNON
          </h2>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Nom du robot:</label>
            <input className="input-field" value={robotName} onChange={(e) => setRobotName(e.target.value)} placeholder="Mechanix" style={{ marginBottom: '1rem' }} />

            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Couleur principale:</div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              {robotColors.map((c) => (
                <button
                  key={c.color}
                  title={c.label}
                  onClick={() => setRobotColor(c.color)}
                  style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: c.color, border: robotColor === c.color ? '3px solid white' : '2px solid transparent',
                    cursor: 'pointer', transition: 'transform 0.2s',
                    transform: robotColor === c.color ? 'scale(1.2)' : 'scale(1)',
                  }}
                />
              ))}
            </div>

            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Trait de caractère:</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
              {traits.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setRobotTrait(t.id)}
                  style={{
                    background: robotTrait === t.id ? 'rgba(157,78,221,0.2)' : 'var(--bg-border)',
                    border: robotTrait === t.id ? '1px solid var(--color-robot)' : '1px solid transparent',
                    color: robotTrait === t.id ? 'var(--color-robot)' : 'var(--text-muted)',
                    padding: '0.5rem', borderRadius: '8px', cursor: 'pointer',
                    textAlign: 'left', fontFamily: 'inherit', fontSize: '0.85rem',
                  }}
                >
                  <div style={{ fontWeight: 700 }}>{t.label}</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{t.desc}</div>
                </button>
              ))}
            </div>

            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Phrase signature:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1rem' }}>
              {signatures.map((s) => (
                <button
                  key={s}
                  onClick={() => setRobotSignature(s)}
                  style={{
                    background: robotSignature === s ? 'rgba(0,212,255,0.1)' : 'var(--bg-border)',
                    border: robotSignature === s ? '1px solid var(--color-primary)' : '1px solid transparent',
                    color: robotSignature === s ? 'var(--color-primary)' : 'var(--text-muted)',
                    padding: '0.5rem 0.75rem', borderRadius: '6px', cursor: 'pointer',
                    textAlign: 'left', fontFamily: 'inherit', fontStyle: 'italic',
                  }}
                >
                  "{s}"
                </button>
              ))}
            </div>

            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Équipement de départ:</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {equipments.map((eq) => (
                <button
                  key={eq.id}
                  onClick={() => setRobotEquip(eq.id)}
                  style={{
                    background: robotEquip === eq.id ? 'rgba(0,255,136,0.1)' : 'var(--bg-border)',
                    border: robotEquip === eq.id ? '1px solid var(--color-success)' : '1px solid transparent',
                    color: robotEquip === eq.id ? 'var(--color-success)' : 'var(--text-muted)',
                    padding: '0.5rem', borderRadius: '8px', cursor: 'pointer',
                    textAlign: 'left', fontFamily: 'inherit', fontSize: '0.8rem',
                  }}
                >
                  <div style={{ fontWeight: 700 }}>{eq.label}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>{eq.desc}</div>
                </button>
              ))}
            </div>
          </div>
          <button
            className="btn-primary"
            style={{ width: '100%', padding: '1rem' }}
            onClick={handleMechanixDone}
            disabled={!robotTrait || !robotSignature || !robotEquip}
          >
            ⚡ Activer {robotName || 'Mechanix'} (+30 Rings)
          </button>
        </div>
      )}

      {/* Step 4: Soccer Team */}
      {step === 4 && (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '480px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '0.5rem', textAlign: 'center' }}>
            PHASE 0 · ÉTAPE 4/6
          </div>
          <h2 style={{ textAlign: 'center', color: 'var(--color-soccer)', marginBottom: '0.5rem', fontWeight: 900 }}>
            ⚽ FORMATION DES OVERDRIVERS FC
          </h2>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Nom de l'équipe:</label>
            <input className="input-field" value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="Overdrivers FC" style={{ marginBottom: '0.75rem' }} />

            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Couleurs du maillot:</label>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>1ère:</span>
                <input type="color" value={teamColor1} onChange={(e) => setTeamColor1(e.target.value)} style={{ width: '36px', height: '36px', border: 'none', borderRadius: '4px', cursor: 'pointer', background: 'none' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>2ème:</span>
                <input type="color" value={teamColor2} onChange={(e) => setTeamColor2(e.target.value)} style={{ width: '36px', height: '36px', border: 'none', borderRadius: '4px', cursor: 'pointer', background: 'none' }} />
              </div>
              <div style={{ display: 'flex', gap: '4px', marginLeft: 'auto' }}>
                {[teamColor1, teamColor2].map((c, i) => (
                  <div key={i} style={{ width: '24px', height: '40px', background: c, borderRadius: '4px' }} />
                ))}
              </div>
            </div>

            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Slogan:</label>
            <input className="input-field" value={teamSlogan} onChange={(e) => setTeamSlogan(e.target.value)} placeholder="On dépasse les limites!" style={{ marginBottom: '0.75rem' }} />

            <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Nom du stade:</label>
            <input className="input-field" value={stadium} onChange={(e) => setStadium(e.target.value)} placeholder="Stade Overdrive" />
          </div>
          <button
            className="btn-success"
            style={{ width: '100%', padding: '1rem' }}
            onClick={handleSoccerDone}
            disabled={!teamName || !teamSlogan || !stadium}
          >
            ⚽ Créer l'équipe (+10 Rings)
          </button>
        </div>
      )}

      {/* Step 5: Objective */}
      {step === 5 && (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '480px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '0.5rem', textAlign: 'center' }}>
            PHASE 0 · ÉTAPE 5/6
          </div>
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '0.5rem', fontWeight: 900 }}>
            🎯 PREMIER OBJECTIF OVERDRIVE
          </h2>
          <div className="card" style={{ marginBottom: '1rem' }}>
            {[
              { key: 'je_veux', label: 'Je veux...', placeholder: 'Ex: améliorer mes notes en maths' },
              { key: 'je_vais', label: 'Je vais...', placeholder: 'Ex: faire 3 exercices par soir' },
              { key: 'comment', label: 'Comment saurai-je que j\'ai réussi?', placeholder: 'Ex: j\'aurai 80%+ à mon prochain test' },
              { key: 'minimum', label: 'Au minimum, je ferai...', placeholder: 'Ex: 1 exercice même les mauvais jours' },
            ].map((field) => (
              <div key={field.key} style={{ marginBottom: '0.75rem' }}>
                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                  {field.label}
                </label>
                <input
                  className="input-field"
                  placeholder={field.placeholder}
                  value={objective[field.key as keyof typeof objective]}
                  onChange={(e) => setObjective((o) => ({ ...o, [field.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>
          <button
            className="btn-secondary"
            style={{ width: '100%', padding: '1rem' }}
            onClick={handleObjectiveDone}
            disabled={!objective.je_veux || !objective.je_vais}
          >
            🎯 Valider mon objectif (+10 Rings)
          </button>
        </div>
      )}

      {/* Step 6: Complete */}
      {step === 6 && (
        <div className="animate-bounce-in" style={{ width: '100%', maxWidth: '480px', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏆</div>
          <div className="overdrive-title" style={{ marginBottom: '0.5rem' }}>PHASE 0</div>
          <div style={{ color: 'var(--color-success)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1.5rem' }}>
            MISSION ACCOMPLIE!
          </div>
          <div className="card" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-muted)' }}>Récapitulatif:</div>
            {completedSteps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <div style={{ color: s.done ? 'var(--color-success)' : 'var(--text-muted)', fontSize: '1.2rem' }}>
                  {s.done ? '✅' : '⬜'}
                </div>
                <div style={{ color: s.done ? 'var(--text-primary)' : 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '2rem' }}>💍</span>
            <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-secondary)' }}>{state.rings}</span>
            <span style={{ color: 'var(--text-muted)' }}>Rings gagnés</span>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '3rem', filter: 'drop-shadow(0 0 15px #808080)' }}>🤖</div>
            <div style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{state.robot.name} — Proto actif!</div>
          </div>
          <button className="btn-secondary" style={{ width: '100%', padding: '1.25rem', fontSize: '1.1rem' }} onClick={handleComplete}>
            ✨ ENTRER DANS OVERDRIVE
          </button>
        </div>
      )}
    </div>
  );
}
