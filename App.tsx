
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Library from './pages/Library';
import Stats from './pages/Stats';
import Detail from './pages/Detail';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import { AppState, Tracker } from './types';
import { loadState, saveState } from './store';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const updateTracker = (id: string, updates: Partial<Tracker>) => {
    setState(prev => ({
      ...prev,
      trackers: prev.trackers.map(t => t.id === id ? { ...t, ...updates } : t)
    }));
  };

  const addTracker = (tracker: Tracker) => {
    setState(prev => ({
      ...prev,
      trackers: [...prev.trackers, tracker],
      totalXP: prev.totalXP + 50
    }));
  };

  const addCategory = (category: any) => {
    setState(prev => ({
      ...prev,
      categories: [...prev.categories, category]
    }));
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-[#F7F7F7] max-w-md mx-auto relative shadow-2xl border-x border-gray-100">
        <Header xp={state.totalXP} />
        
        <main className="flex-1 overflow-y-auto pb-24 px-4 pt-6">
          <Routes>
            <Route path="/" element={<Home state={state} />} />
            <Route path="/library" element={<Library state={state} addTracker={addTracker} addCategory={addCategory} />} />
            <Route path="/stats" element={<Stats state={state} />} />
            <Route path="/profile" element={<Profile state={state} />} />
            <Route path="/tracker/:id" element={<Detail state={state} updateTracker={updateTracker} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </HashRouter>
  );
};

export default App;
