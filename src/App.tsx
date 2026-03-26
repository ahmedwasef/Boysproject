import React, { useState, useCallback, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { loadState, saveState, updateStreak } from './store/gameState';
import type { GameState } from './store/gameState';
import { Notification, setGlobalNotify } from './components/Notification';
import type { NotificationItem } from './components/Notification';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { Phase1 } from './pages/Phase1';
import { Phase2 } from './pages/Phase2';
import { Phase3 } from './pages/Phase3';
import { Phase4 } from './pages/Phase4';
import { Phase5 } from './pages/Phase5';
import { Bank } from './pages/Bank';
import { Soccer } from './pages/Soccer';
import { CodeLab } from './pages/CodeLab';
import { RobotPage } from './pages/RobotPage';
import { Shop } from './pages/Shop';

export interface AppContextValue {
  state: GameState;
  setState: (s: GameState) => void;
  addNotification: (text: string, type: NotificationItem['type'], x?: number, y?: number) => void;
}

export const AppContext = React.createContext<AppContextValue>({
  state: {} as GameState,
  setState: () => {},
  addNotification: () => {},
});

function BottomNav() {
  const location = useLocation();
  const active = (path: string) => location.pathname.startsWith(path) ? 'bottom-nav-item active' : 'bottom-nav-item';

  if (location.pathname === '/onboarding') return null;

  return (
    <nav className="bottom-nav">
      <Link to="/dashboard" className={active('/dashboard')}>
        <span style={{ fontSize: '1.4rem' }}>🏠</span>
        <span>Accueil</span>
      </Link>
      <Link to="/phase/2" className={active('/phase/2')}>
        <span style={{ fontSize: '1.4rem' }}>📚</span>
        <span>Académique</span>
      </Link>
      <Link to="/soccer" className={active('/soccer')}>
        <span style={{ fontSize: '1.4rem' }}>⚽</span>
        <span>Ligue</span>
      </Link>
      <Link to="/bank" className={active('/bank')}>
        <span style={{ fontSize: '1.4rem' }}>💰</span>
        <span>Banque</span>
      </Link>
      <Link to="/robot" className={active('/robot')}>
        <span style={{ fontSize: '1.4rem' }}>🤖</span>
        <span>Mechanix</span>
      </Link>
    </nav>
  );
}

function AppInner() {
  const [state, setStateRaw] = useState<GameState>(() => {
    const loaded = loadState();
    return updateStreak(loaded);
  });
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const setState = useCallback((newState: GameState) => {
    setStateRaw(newState);
    saveState(newState);
  }, []);

  const addNotification = useCallback((text: string, type: NotificationItem['type'], x?: number, y?: number) => {
    const id = `notif_${Date.now()}_${Math.random()}`;
    setNotifications((prev) => [...prev.slice(-4), { id, text, type, x, y }]);
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  useEffect(() => {
    setGlobalNotify(addNotification);
  }, [addNotification]);

  const location = useLocation();
  const isOnboarding = location.pathname === '/onboarding';

  return (
    <AppContext.Provider value={{ state, setState, addNotification }}>
      <div style={{ minHeight: '100vh', paddingBottom: isOnboarding ? 0 : '70px' }}>
        <Routes>
          <Route path="/" element={
            state.phase0Completed
              ? <Navigate to="/dashboard" replace />
              : <Navigate to="/onboarding" replace />
          } />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={
            state.phase0Completed ? <Dashboard /> : <Navigate to="/onboarding" replace />
          } />
          <Route path="/phase/1" element={<Phase1 />} />
          <Route path="/phase/2" element={<Phase2 />} />
          <Route path="/phase/3" element={<Phase3 />} />
          <Route path="/phase/4" element={<Phase4 />} />
          <Route path="/phase/5" element={<Phase5 />} />
          <Route path="/bank" element={<Bank />} />
          <Route path="/soccer" element={<Soccer />} />
          <Route path="/codelab" element={<CodeLab />} />
          <Route path="/robot" element={<RobotPage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <BottomNav />
        <Notification notifications={notifications} onDismiss={dismissNotification} />
      </div>
    </AppContext.Provider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}

export default App;
