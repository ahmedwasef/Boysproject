import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';
import { PomodoroTimer } from '../components/PomodoroTimer';

type Subject = 'maths' | 'francais' | 'sciences' | 'geographie' | 'histoire';

interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
}

const subjectConfig: Record<Subject, { label: string; icon: string; color: string; player: string; playerIcon: string }> = {
  maths: { label: 'Mathématiques', icon: '🔢', color: 'var(--color-primary)', player: 'Algebro', playerIcon: '🧮' },
  francais: { label: 'Français', icon: '📖', color: 'var(--color-success)', player: 'Verbius', playerIcon: '📝' },
  sciences: { label: 'Sciences', icon: '🔬', color: 'var(--color-robot)', player: 'Technomax', playerIcon: '⚗️' },
  geographie: { label: 'Géographie', icon: '🗺️', color: 'var(--color-secondary)', player: 'Globalio', playerIcon: '🌍' },
  histoire: { label: 'Histoire', icon: '📜', color: 'var(--color-danger)', player: 'Coderunner', playerIcon: '🏛️' },
};

const quizData: Record<Subject, QuizQuestion[][]> = {
  maths: [
    [
      { q: 'Calcule: -8 + 5 = ?', options: ['-3', '3', '-13', '13'], correct: 0 },
      { q: 'Quelle fraction est équivalente à 2/4?', options: ['1/2', '2/3', '3/4', '1/4'], correct: 0 },
      { q: "L'aire d'un rectangle de 6cm × 4cm?", options: ['10cm²', '20cm²', '24cm²', '48cm²'], correct: 2 },
      { q: 'Résous: 3x = 12, x = ?', options: ['4', '3', '9', '36'], correct: 0 },
      { q: "Sur 100 élèves, 40% aiment le soccer. Combien?", options: ['60', '40', '20', '30'], correct: 1 },
    ],
    [
      { q: 'Simplifie: 2x + 3x = ?', options: ['5x', '6x', '5x²', '2x+3'], correct: 0 },
      { q: 'Résous: x + 7 = 15, x = ?', options: ['8', '22', '7', '15'], correct: 0 },
      { q: 'Si x=3, calcule: 2x + 1 = ?', options: ['5', '7', '8', '6'], correct: 1 },
      { q: "Un robot avance à 2x km/h pendant 3h. Distance?", options: ['6x', '5x', '2x+3', '6'], correct: 0 },
      { q: 'Résous: 2x - 4 = 8, x = ?', options: ['6', '4', '2', '12'], correct: 0 },
    ],
    [
      { q: 'Calcule: 15% de 200 = ?', options: ['15', '30', '20', '25'], correct: 1 },
      { q: "Quel est le périmètre d'un carré de côté 7cm?", options: ['14cm', '28cm', '49cm', '21cm'], correct: 1 },
      { q: '2³ = ?', options: ['6', '8', '9', '4'], correct: 1 },
      { q: 'Factorise: 6x + 9 = ?', options: ['3(2x+3)', '6(x+3)', '2(3x+9)', '9(x+1)'], correct: 0 },
      { q: '-3 × (-4) = ?', options: ['-12', '12', '-7', '7'], correct: 1 },
    ],
    [
      { q: "L'hypoténuse d'un triangle rectangle de côtés 3 et 4 est?", options: ['5', '7', '6', '4.5'], correct: 0 },
      { q: 'Simplifie: (2x + 4) / 2 = ?', options: ['x + 2', '2x + 2', 'x + 4', 'x + 8'], correct: 0 },
      { q: '40% de 80 = ?', options: ['20', '32', '40', '48'], correct: 1 },
      { q: 'Résous: 5x + 3 = 18, x = ?', options: ['3', '4', '5', '2'], correct: 0 },
      { q: 'Arrondis 3.756 au centième: ?', options: ['3.75', '3.76', '3.7', '3.8'], correct: 1 },
    ],
  ],
  francais: [
    [
      { q: "Dans 'Le robot courut rapidement', quel est le verbe?", options: ['robot', 'courut', 'rapidement', 'le'], correct: 1 },
      { q: "Synonyme de 'rapide'?", options: ['lent', 'vif', 'lourd', 'calme'], correct: 1 },
      { q: "Quel temps est 'il mange'?", options: ['passé', 'futur', 'présent', 'imparfait'], correct: 2 },
      { q: "Trouve la faute: 'Les robots sont puissant'", options: ['Les', 'robots', 'sont', 'puissant → puissants'], correct: 3 },
      { q: "'Sonic franchit la ligne d'arrivée en premier' — qui a gagné?", options: ['Eggman', 'Tails', 'Sonic', 'Shadow'], correct: 2 },
    ],
    [
      { q: "Quel est le sujet dans 'Mon ami joue au soccer'?", options: ['joue', 'soccer', 'Mon ami', 'au'], correct: 2 },
      { q: "Antonyme de 'courageux'?", options: ['brave', 'fort', 'peureux', 'heureux'], correct: 2 },
      { q: "Conjugue 'aller' à la 1ère pers. du futur: 'Je ___'", options: ['aille', 'irai', 'allais', 'vais'], correct: 1 },
      { q: "Le pluriel de 'cheval' est?", options: ['chevals', 'chevales', 'chevaux', 'chevals'], correct: 2 },
      { q: "Type de phrase: 'Vas-tu à l'école?'", options: ['déclarative', 'exclamative', 'interrogative', 'impérative'], correct: 2 },
    ],
    [
      { q: "Quel est le complément dans 'Je mange une pomme'?", options: ['Je', 'mange', 'une pomme', 'une'], correct: 2 },
      { q: "Le participe passé de 'finir' est?", options: ['fini', 'finissant', 'finira', 'finisse'], correct: 0 },
      { q: "Quel déterminant est 'ce'?", options: ['article', 'possessif', 'démonstratif', 'numéral'], correct: 2 },
      { q: "Quel figure de style est 'il est fort comme un lion'?", options: ['métaphore', 'comparaison', 'personnification', 'hyperbole'], correct: 1 },
      { q: "'Les feuilles tombent.' Le sujet est?", options: ['tombent', 'Les', 'feuilles', 'Les feuilles'], correct: 3 },
    ],
    [
      { q: "Genre de texte: une histoire avec des personnages imaginaires?", options: ['documentaire', 'informatif', 'narratif', 'argumentatif'], correct: 2 },
      { q: "Accord correct: 'Elles sont ___' (beau)?", options: ['beau', 'belle', 'beaux', 'belles'], correct: 3 },
      { q: "Un synonyme de 'regarder' est?", options: ['entendre', 'observer', 'toucher', 'sentir'], correct: 1 },
      { q: "Dans 'je parlerai', quel temps est utilisé?", options: ['imparfait', 'futur simple', 'conditionnel', 'passé composé'], correct: 1 },
      { q: "Le préfixe 're-' dans 'relire' signifie?", options: ['avant', 'après', 'encore', 'contre'], correct: 2 },
    ],
  ],
  sciences: [
    [
      { q: 'Quel état a une forme ET un volume définis?', options: ['liquide', 'gaz', 'solide', 'plasma'], correct: 2 },
      { q: "L'imprimante 3D construit couche par couche?", options: ['Vrai', 'Faux'], correct: 0 },
      { q: 'Énergie renouvelable?', options: ['pétrole', 'charbon', 'gaz', 'soleil'], correct: 3 },
      { q: "L'écosystème comprend vivants ET environnement?", options: ['Vrai', 'Faux'], correct: 0 },
      { q: 'Technologie utilisant des ondes radio?', options: ['WiFi', 'câble électrique', 'fibre', 'eau'], correct: 0 },
    ],
    [
      { q: 'Quelle cellule est la plus petite unité du vivant?', options: ['organe', 'tissu', 'cellule', 'système'], correct: 2 },
      { q: 'La photosynthèse produit de l\'oxygène?', options: ['Vrai', 'Faux'], correct: 0 },
      { q: 'Le fer est un matériau?', options: ['plastique', 'métal', 'bois', 'céramique'], correct: 1 },
      { q: "L'eau bout à quelle température?", options: ['50°C', '75°C', '100°C', '120°C'], correct: 2 },
      { q: 'Un circuit en série a combien de chemins?', options: ['1', '2', '3', 'plusieurs'], correct: 0 },
    ],
    [
      { q: 'La gravité est une force de?', options: ['répulsion', 'attraction', 'rotation', 'friction'], correct: 1 },
      { q: 'Symbole chimique de l\'eau?', options: ['H2O', 'CO2', 'O2', 'NaCl'], correct: 0 },
      { q: 'Quelle planète est la plus proche du Soleil?', options: ['Vénus', 'Terre', 'Mercure', 'Mars'], correct: 2 },
      { q: 'La lune est un satellite naturel de la Terre?', options: ['Vrai', 'Faux'], correct: 0 },
      { q: 'Énergie d\'une chute d\'eau = énergie?', options: ['chimique', 'nucléaire', 'hydraulique', 'thermique'], correct: 2 },
    ],
    [
      { q: 'ADN = support de l\'hérédité?', options: ['Vrai', 'Faux'], correct: 0 },
      { q: 'L\'air est composé principalement de?', options: ['oxygène', 'dioxyde de carbone', 'azote', 'argon'], correct: 2 },
      { q: 'Réaction chimique : bois qui brûle?', options: ['physique', 'chimique', 'biologique', 'nucléaire'], correct: 1 },
      { q: 'Vitesse de la lumière (arrondi)?', options: ['300 000 km/s', '150 000 km/s', '600 000 km/s', '30 000 km/s'], correct: 0 },
      { q: 'L\'imprimante 3D utilise quel processus?', options: ['soustraction', 'injection', 'addition', 'fusion seule'], correct: 2 },
    ],
  ],
  geographie: [
    [
      { q: 'Continent le plus grand?', options: ['Amérique', 'Europe', 'Asie', 'Afrique'], correct: 2 },
      { q: 'Capitale du Canada?', options: ['Toronto', 'Montréal', 'Ottawa', 'Vancouver'], correct: 2 },
      { q: 'Fleuve traversant Montréal?', options: ['Outaouais', 'Richelieu', 'Saint-Laurent', 'Saguenay'], correct: 2 },
      { q: 'Combien de continents?', options: ['5', '7', '6', '8'], correct: 1 },
      { q: 'Pays le plus peuplé?', options: ['USA', 'Inde', 'Chine', 'Brésil'], correct: 1 },
    ],
    [
      { q: 'Plus grand océan?', options: ['Atlantique', 'Indien', 'Arctique', 'Pacifique'], correct: 3 },
      { q: 'Capitale de la France?', options: ['Lyon', 'Marseille', 'Paris', 'Bordeaux'], correct: 2 },
      { q: 'Désert le plus chaud?', options: ['Gobi', 'Sahara', 'Atacama', 'Sonoran'], correct: 1 },
      { q: 'Plus long fleuve du monde?', options: ['Mississippi', 'Nil', 'Amazone', 'Yangtze'], correct: 1 },
      { q: 'Pays d\'où vient Sonic?', options: ['USA', 'France', 'Japon', 'Corée'], correct: 2 },
    ],
    [
      { q: 'Plus haute montagne du monde?', options: ['K2', 'Everest', 'Mont Blanc', 'Kilimandjaro'], correct: 1 },
      { q: 'Capitale de l\'Australie?', options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'], correct: 2 },
      { q: 'Province du Québec est en?', options: ['Ontario', 'Canada', 'France', 'Acadie'], correct: 1 },
      { q: 'Le Saint-Laurent se jette dans?', options: ["lac Ontario", "mer du Nord", "golfe Saint-Laurent", "baie d'Hudson"], correct: 2 },
      { q: 'Continent de l\'Équateur?', options: ['Asie', 'Afrique', 'Amérique du Sud', "Océanie"], correct: 1 },
    ],
    [
      { q: 'Pays avec le plus de langues officielles?', options: ['Canada', 'Suisse', 'Bolivie', 'Inde'], correct: 3 },
      { q: 'Le tropique du Cancer passe par?', options: ['Canada', 'Mexique', 'Brésil', 'Argentine'], correct: 1 },
      { q: 'Capitale du Mexique?', options: ['Guadalajara', 'Monterrey', 'Mexico', 'Cancún'], correct: 2 },
      { q: 'Plus grand pays du monde par superficie?', options: ['Canada', 'USA', 'Russie', 'Chine'], correct: 2 },
      { q: 'Langue officielle du Brésil?', options: ['espagnol', 'français', 'portugais', 'anglais'], correct: 2 },
    ],
  ],
  histoire: [
    [
      { q: 'Première nation à se poser sur la Lune?', options: ['URSS', 'France', 'USA', 'Chine'], correct: 2 },
      { q: 'Confédération canadienne: quelle année?', options: ['1837', '1867', '1867', '1900'], correct: 1 },
      { q: 'Qui était Champlain?', options: ['roi de France', 'explorateur', 'guerrier', 'commerçant'], correct: 1 },
      { q: 'Qui a découvert l\'Amérique selon les Européens?', options: ['Magellan', 'Colomb', 'Vespucci', 'Cartier'], correct: 1 },
      { q: 'La Nouvelle-France est devenue quoi?', options: ['Mexique', 'Ontario', 'Québec/Canada', 'Acadie'], correct: 2 },
    ],
    [
      { q: 'Première guerre mondiale: quelle année de début?', options: ['1904', '1914', '1939', '1918'], correct: 1 },
      { q: 'Qui a inventé l\'imprimerie?', options: ['Newton', 'Gutenberg', 'Edison', 'Da Vinci'], correct: 1 },
      { q: 'La Révolution française: quelle année?', options: ['1776', '1789', '1800', '1815'], correct: 1 },
      { q: 'Quel événement a commencé la 2ème guerre mondiale?', options: ['Hiroshima', 'Invasion de la Pologne', 'Pearl Harbor', 'D-Day'], correct: 1 },
      { q: 'Qui était René Lévesque?', options: ['Premier ministre du Canada', 'Premier ministre du Québec', 'Explorateur', 'Poète'], correct: 1 },
    ],
    [
      { q: 'Copernic a découvert que la Terre tourne autour de?', options: ['la Lune', 'Mars', 'le Soleil', 'Saturne'], correct: 2 },
      { q: 'La Charte des droits a été adoptée au Canada en?', options: ['1967', '1982', '1995', '2000'], correct: 1 },
      { q: 'Quel peuple habitait l\'Amérique avant les Européens?', options: ['Romains', 'Autochtones', 'Vikings', 'Anglais'], correct: 1 },
      { q: 'Première femme astronaute?', options: ['Valentina Terechkova', 'Sally Ride', 'Christa McAuliffe', 'Judith Resnik'], correct: 0 },
      { q: 'Événement d\'octobre 1970 au Québec?', options: ['Expo 67', 'Référendum', 'Crise d\'octobre', 'Jeux olympiques'], correct: 2 },
    ],
    [
      { q: 'La bataille des Plaines d\'Abraham, quelle année?', options: ['1608', '1759', '1812', '1867'], correct: 1 },
      { q: 'Qui a fondé Montréal?', options: ['Champlain', 'Maisonneuve', 'Cartier', 'Champlain'], correct: 1 },
      { q: 'Les Vikings ont-ils visité l\'Amérique avant Colomb?', options: ['Vrai', 'Faux'], correct: 0 },
      { q: 'Quel mouvement a lutté contre l\'apartheid?', options: ['Communisme', 'Suffragettes', 'ANC', 'LGBTQ+'], correct: 2 },
      { q: 'Internet a été inventé dans les années?', options: ['1960s/70s', '1980s', '1990s', '2000s'], correct: 0 },
    ],
  ],
};

const subjectUnits: Record<Subject, string[]> = {
  maths: ['Arithmétique & Fractions', 'Algèbre', 'Géométrie', 'Statistiques'],
  francais: ['Lecture & Compréhension', 'Grammaire', 'Conjugaison', 'Expression écrite'],
  sciences: ['Matière & Énergie', 'Biologie', 'Physique', 'Technologie'],
  geographie: ['Continents & Pays', 'Géographie physique', 'Québec & Canada', 'Population mondiale'],
  histoire: ['Nouvelle-France', 'Canada Confédéré', 'Monde moderne', 'Époque contemporaine'],
};

export function Phase2() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [activeSubject, setActiveSubject] = useState<Subject>('maths');
  const [activeUnit, setActiveUnit] = useState<number | null>(null);
  const [quizActive, setQuizActive] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showPomodoro, setShowPomodoro] = useState(false);

  const subjects = Object.keys(subjectConfig) as Subject[];

  function startQuiz(unitIndex: number) {
    setActiveUnit(unitIndex);
    setQuizActive(true);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizDone(false);
    setSelectedAnswer(null);
  }

  function handleAnswer(idx: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    const questions = quizData[activeSubject][activeUnit!] || [];
    if (idx === questions[quizIndex].correct) {
      setQuizScore((s) => s + 1);
    }
    setTimeout(() => {
      if (quizIndex < questions.length - 1) {
        setQuizIndex((i) => i + 1);
        setSelectedAnswer(null);
      } else {
        setQuizDone(true);
        const finalScore = idx === questions[quizIndex].correct ? quizScore + 1 : quizScore;
        const actId = `quiz_${activeSubject}_${activeUnit}`;
        let rings = 5;
        if (finalScore === 5) rings = 25;
        else if (finalScore === 4) rings = 20;
        else if (finalScore === 3) rings = 15;
        const newState = addRings({ ...state, completedActivities: [...state.completedActivities.filter((a) => a !== actId), actId] }, rings);
        setState(newState);
        addNotification(`+${rings} Rings 💍 — Score: ${finalScore}/5`, 'rings');
      }
    }, 800);
  }

  const activeConf = subjectConfig[activeSubject];
  const questions = quizActive && activeUnit !== null ? (quizData[activeSubject][activeUnit] || []) : [];
  const currentQuestion = questions[quizIndex];

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <div className="overdrive-title" style={{ fontSize: '1.5rem' }}>PHASE 2</div>
        <div style={{ color: 'var(--text-muted)' }}>Académique Fondation</div>
      </div>

      {/* Subject tabs */}
      <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--bg-border)', marginBottom: '1.25rem', overflowX: 'auto' }}>
        {subjects.map((s) => {
          const conf = subjectConfig[s];
          return (
            <button
              key={s}
              onClick={() => { setActiveSubject(s); setQuizActive(false); setActiveUnit(null); }}
              style={{
                padding: '0.6rem 0.75rem',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: activeSubject === s ? conf.color : 'var(--text-muted)',
                borderBottom: activeSubject === s ? `2px solid ${conf.color}` : '2px solid transparent',
                fontWeight: activeSubject === s ? 700 : 400,
                whiteSpace: 'nowrap',
                fontFamily: 'inherit',
                fontSize: '0.85rem',
              }}
            >
              {conf.icon} {conf.label}
            </button>
          );
        })}
      </div>

      {!quizActive ? (
        <div>
          {/* Player card */}
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', border: `1px solid ${activeConf.color}40` }}>
            <div style={{ fontSize: '3rem' }}>{activeConf.playerIcon}</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: '1.1rem', color: activeConf.color }}>{activeConf.player}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Joueur {activeConf.label}</div>
              <div className="badge badge-primary" style={{ marginTop: '0.25rem', fontSize: '0.65rem' }}>
                Niveau: {state.academicLevels[activeSubject as keyof typeof state.academicLevels] || 'proto'}
              </div>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div style={{ color: activeConf.color, fontWeight: 900 }}>
                {state.soccer.players[
                  activeSubject === 'maths' ? 'algebro'
                  : activeSubject === 'francais' ? 'verbius'
                  : activeSubject === 'sciences' ? 'technomax'
                  : activeSubject === 'geographie' ? 'globalio' : 'coderunner'
                ]}%
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Forme</div>
            </div>
          </div>

          {/* Units */}
          <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
            📦 UNITÉS D'APPRENTISSAGE
          </h3>
          {subjectUnits[activeSubject].map((unit, i) => {
            const actId = `quiz_${activeSubject}_${i}`;
            const done = state.completedActivities.includes(actId);
            return (
              <div key={i} className="card" style={{ marginBottom: '0.75rem', border: done ? '1px solid var(--color-success)' : '1px solid var(--bg-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>Unité {i + 1}: {unit}</div>
                    {done && <div style={{ color: 'var(--color-success)', fontSize: '0.8rem' }}>✅ Complété</div>}
                  </div>
                  <button
                    className="btn-primary"
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={() => startQuiz(i)}
                  >
                    🎯 {done ? 'Rejouer' : 'Défi'}
                  </button>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: done ? '100%' : '0%', background: activeConf.color }} />
                </div>
              </div>
            );
          })}

          {/* Pomodoro toggle */}
          <button
            className="btn-ghost"
            style={{ width: '100%', marginTop: '0.5rem' }}
            onClick={() => setShowPomodoro((v) => !v)}
          >
            ⏱️ {showPomodoro ? 'Masquer' : 'Afficher'} la minuterie Pomodoro
          </button>
          {showPomodoro && (
            <div style={{ marginTop: '1rem' }}>
              <PomodoroTimer
                onComplete={(rings) => {
                  const newState = addRings({ ...state, todayPomodoros: state.todayPomodoros + 1 }, rings);
                  setState(newState);
                  addNotification(`+${rings} Rings 💍 — Mi-temps terminée!`, 'rings');
                }}
                todayPomodoros={state.todayPomodoros}
              />
            </div>
          )}
        </div>
      ) : (
        /* Quiz */
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <button className="btn-ghost" style={{ fontSize: '0.85rem', padding: '0.4rem 0.75rem' }} onClick={() => setQuizActive(false)}>
              ← Retour
            </button>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Unité {activeUnit! + 1}: {subjectUnits[activeSubject][activeUnit!]}
            </div>
            {!quizDone && (
              <div style={{ color: activeConf.color, fontWeight: 700 }}>{quizIndex + 1}/{questions.length}</div>
            )}
          </div>

          {!quizDone && currentQuestion ? (
            <div className="animate-fade-in">
              <div className="card" style={{ marginBottom: '1rem', border: `1px solid ${activeConf.color}40` }}>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.25rem' }}>
                  {currentQuestion.q}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {currentQuestion.options.map((opt, i) => {
                    let bg = 'var(--bg-border)';
                    let border = '1px solid transparent';
                    let color = 'var(--text-primary)';
                    if (selectedAnswer !== null) {
                      if (i === currentQuestion.correct) { bg = 'rgba(0,255,136,0.15)'; border = '1px solid var(--color-success)'; color = 'var(--color-success)'; }
                      else if (i === selectedAnswer && i !== currentQuestion.correct) { bg = 'rgba(255,68,102,0.15)'; border = '1px solid var(--color-danger)'; color = 'var(--color-danger)'; }
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        disabled={selectedAnswer !== null}
                        style={{ background: bg, border, color, padding: '0.75rem 1rem', borderRadius: '8px', cursor: selectedAnswer !== null ? 'default' : 'pointer', textAlign: 'left', fontFamily: 'inherit', fontSize: '0.95rem', transition: 'all 0.3s' }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${((quizIndex) / questions.length) * 100}%`, background: activeConf.color }} />
              </div>
            </div>
          ) : quizDone && (
            <div className="animate-bounce-in">
              <div className="card" style={{ textAlign: 'center', border: `2px solid ${quizScore >= 4 ? 'var(--color-success)' : 'var(--color-secondary)'}` }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
                  {quizScore === 5 ? '🏆' : quizScore >= 4 ? '⭐' : quizScore >= 3 ? '✅' : '🔧'}
                </div>
                <div style={{ fontWeight: 900, fontSize: '1.4rem', color: quizScore >= 4 ? 'var(--color-success)' : 'var(--color-secondary)', marginBottom: '0.5rem' }}>
                  {quizScore}/5 correct{quizScore > 1 ? 's' : ''}
                </div>
                {quizScore < 3 && (
                  <div style={{ color: 'var(--color-robot)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    🔧 Mode Réparation: continue à pratiquer, tu vas t'améliorer!
                  </div>
                )}
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  {quizScore === 5 ? '+25 Rings' : quizScore === 4 ? '+20 Rings' : quizScore === 3 ? '+15 Rings' : '+5 Rings'} gagnés!
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                  <button className="btn-primary" onClick={() => startQuiz(activeUnit!)}>🔄 Rejouer</button>
                  <button className="btn-ghost" onClick={() => setQuizActive(false)}>← Retour</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
