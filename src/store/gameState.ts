export interface GameState {
  player: {
    name: string;
    avatar: string;
    profileType: 'speedrunner' | 'explorer' | 'competitor' | 'strategist' | null;
  };
  robot: {
    name: string;
    color: string;
    trait: string;
    signature: string;
    equipment: string;
    level: number;
    xp: number;
  };
  soccer: {
    teamName: string;
    colors: [string, string];
    slogan: string;
    stadium: string;
    players: {
      algebro: number;
      verbius: number;
      technomax: number;
      globalio: number;
      coderunner: number;
    };
    wins: number;
    losses: number;
    draws: number;
  };
  rings: number;
  totalRingsEarned: number;
  credits: number;
  currentPhase: 0 | 1 | 2 | 3 | 4 | 5;
  phase0Completed: boolean;
  streak: number;
  lastActiveDate: string;
  completedActivities: string[];
  habits: Array<{ id: string; name: string; streak: number; lastCompleted: string }>;
  todayPomodoros: number;
  weeklyMissions: Array<{ id: string; name: string; rings: number; completed: boolean; type: 'main' | 'secondary' | 'bonus' }>;
  academicLevels: {
    math: 'proto' | 'scout' | 'runner' | 'striker';
    french: 'proto' | 'scout' | 'runner' | 'striker';
    science: 'proto' | 'scout' | 'runner' | 'striker';
    geography: 'proto' | 'scout' | 'runner' | 'striker';
  };
  unlockedBlueprints: string[];
  codeLabLevel: number;
  insuranceActive: boolean;
  insuranceDaysLeft: number;
  powerUpActive: boolean;
  powerUpDaysLeft: number;
  onboardingStep: number;
  declaration: string;
  eisenhowerTasks: Array<{ id: string; text: string; quadrant: 'cc' | 'ent' | 'pl' | 'hj'; completed: boolean }>;
  routineCompletions: Record<string, boolean>;
  scenariosCompleted: string[];
  bossProgress: Record<string, number>;
  bossesDefeated: string[];
  autonomyScore: number;
  activityLog: Array<{ id: string; text: string; rings: number; timestamp: string }>;
  lastMatchDate: string;
  standingsData: Array<{ name: string; wins: number; losses: number; draws: number; points: number }>;
  pomodoroSessions: number;
  weeklyMissionDate: string;
}

export const defaultState: GameState = {
  player: { name: '', avatar: '🎮', profileType: null },
  robot: {
    name: 'Mechanix',
    color: '#00d4ff',
    trait: '',
    signature: '',
    equipment: '',
    level: 1,
    xp: 0,
  },
  soccer: {
    teamName: 'Overdrivers FC',
    colors: ['#00d4ff', '#ffd700'],
    slogan: 'On dépasse les limites!',
    stadium: 'Stade Overdrive',
    players: { algebro: 70, verbius: 70, technomax: 70, globalio: 70, coderunner: 70 },
    wins: 0,
    losses: 0,
    draws: 0,
  },
  rings: 0,
  totalRingsEarned: 0,
  credits: 0,
  currentPhase: 0,
  phase0Completed: false,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedActivities: [],
  habits: [],
  todayPomodoros: 0,
  weeklyMissions: [
    { id: 'wm1', name: 'Complète 3 séances Pomodoro', rings: 50, completed: false, type: 'main' },
    { id: 'wm2', name: 'Termine 2 défis académiques', rings: 30, completed: false, type: 'secondary' },
    { id: 'wm3', name: 'Maintiens ta routine 3 jours', rings: 20, completed: false, type: 'bonus' },
  ],
  academicLevels: { math: 'proto', french: 'proto', science: 'proto', geography: 'proto' },
  unlockedBlueprints: [],
  codeLabLevel: 1,
  insuranceActive: false,
  insuranceDaysLeft: 0,
  powerUpActive: false,
  powerUpDaysLeft: 0,
  onboardingStep: 0,
  declaration: '',
  eisenhowerTasks: [],
  routineCompletions: {},
  scenariosCompleted: [],
  bossProgress: {},
  bossesDefeated: [],
  autonomyScore: 0,
  activityLog: [],
  lastMatchDate: '',
  standingsData: [
    { name: 'Overdrivers FC', wins: 0, losses: 0, draws: 0, points: 0 },
    { name: 'Les Algorithmes FC', wins: 2, losses: 1, draws: 0, points: 6 },
    { name: 'Techno United', wins: 1, losses: 1, draws: 1, points: 4 },
    { name: 'Pixel Rangers', wins: 1, losses: 2, draws: 0, points: 3 },
    { name: 'Code Warriors', wins: 0, losses: 2, draws: 1, points: 1 },
  ],
  pomodoroSessions: 0,
  weeklyMissionDate: new Date().toISOString().split('T')[0],
};

const STORAGE_KEY = 'overdrive_state';

export function saveState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state', e);
  }
}

export function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return { ...defaultState, ...parsed };
  } catch (e) {
    console.error('Failed to load state', e);
    return { ...defaultState };
  }
}

export function addRings(state: GameState, amount: number): GameState {
  const multiplier = state.powerUpActive ? 1.1 : 1;
  const earned = Math.round(amount * multiplier);
  const newRings = state.rings + earned;
  const newTotal = state.totalRingsEarned + earned;
  const newLevel = getRobotLevel(newTotal);

  const logEntry = {
    id: `log_${Date.now()}`,
    text: `+${earned} Rings gagnés`,
    rings: earned,
    timestamp: new Date().toISOString(),
  };

  return {
    ...state,
    rings: newRings,
    totalRingsEarned: newTotal,
    robot: { ...state.robot, level: newLevel, xp: newTotal },
    activityLog: [logEntry, ...state.activityLog].slice(0, 20),
  };
}

export function removeRings(state: GameState, amount: number): GameState {
  if (state.insuranceActive) return state;
  const maxRemove = Math.floor(state.rings * 0.2);
  const actualRemove = Math.min(amount, maxRemove);
  const newRings = Math.max(10, state.rings - actualRemove);
  return { ...state, rings: newRings };
}

export function addCredits(state: GameState, amount: number): GameState {
  return { ...state, credits: state.credits + amount };
}

export function spendCredits(state: GameState, amount: number): GameState {
  if (state.credits < amount) return state;
  return { ...state, credits: state.credits - amount };
}

export function getRobotLevel(totalRings: number): number {
  if (totalRings >= 2000) return 6;
  if (totalRings >= 1000) return 5;
  if (totalRings >= 500) return 4;
  if (totalRings >= 200) return 3;
  if (totalRings >= 75) return 2;
  return 1;
}

export function getNextMilestone(totalRings: number): { rings: number; label: string } {
  if (totalRings < 75) return { rings: 75, label: 'Scout Mechanix' };
  if (totalRings < 200) return { rings: 200, label: 'Runner Mechanix' };
  if (totalRings < 500) return { rings: 500, label: 'Striker Mechanix' };
  if (totalRings < 1000) return { rings: 1000, label: 'Omega Mechanix' };
  if (totalRings < 2000) return { rings: 2000, label: 'OVERDRIVE Mechanix' };
  return { rings: 2000, label: 'MAÎTRE OVERDRIVE' };
}

export function getLevelName(level: number): string {
  const names = ['', 'Proto', 'Scout', 'Runner', 'Striker', 'Omega', 'Overdrive'];
  return names[level] || 'Proto';
}

export function updateStreak(state: GameState): GameState {
  const today = new Date().toISOString().split('T')[0];
  const last = state.lastActiveDate;
  if (last === today) return state;
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const newStreak = last === yesterday ? state.streak + 1 : 1;
  return { ...state, streak: newStreak, lastActiveDate: today, todayPomodoros: 0 };
}
