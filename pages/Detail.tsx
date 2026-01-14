
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppState, Tracker } from '../types';
import { getAiMotivation } from '../services/geminiService';

interface DetailProps {
  state: AppState;
  updateTracker: (id: string, updates: Partial<Tracker>) => void;
}

const Detail: React.FC<DetailProps> = ({ state, updateTracker }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [motivation, setMotivation] = useState<string>("Loading your coach's nudge...");
  
  const tracker = state.trackers.find(t => t.id === id);
  if (!tracker) return <div>Not found</div>;

  const todayStr = new Date().toISOString().split('T')[0];
  const isCompletedToday = tracker.lastCompleted === todayStr;

  useEffect(() => {
    const fetchMotivation = async () => {
      const msg = await getAiMotivation(state.userName, tracker.streak, tracker.name);
      setMotivation(msg);
    };
    fetchMotivation();
  }, [tracker.name, tracker.streak, state.userName]);

  const handleComplete = () => {
    if (isCompletedToday) return;

    const newHistory = [...tracker.history, todayStr];
    updateTracker(tracker.id, {
      lastCompleted: todayStr,
      streak: tracker.streak + 1,
      history: newHistory
    });
  };

  return (
    <div className="flex flex-col items-center py-4 space-y-8 h-full">
      <div className="w-full flex justify-between items-center px-2">
        <button onClick={() => navigate('/')} className="text-gray-400 text-2xl">✕</button>
        <div className="flex-1 px-4">
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#58CC02] transition-all duration-500" 
              style={{ width: isCompletedToday ? '100%' : '50%' }}
            ></div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-4">
        <div className="w-40 h-40 bg-white rounded-3xl duo-shadow flex items-center justify-center text-8xl mx-auto border-2 border-gray-100">
          {tracker.icon}
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{tracker.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-orange-500 text-xl font-bold">🔥 {tracker.streak} Day Streak</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border-2 border-gray-100 duo-shadow relative w-full">
        <div className="absolute -top-4 -left-2 bg-white w-12 h-12 rounded-full border-2 border-gray-100 flex items-center justify-center text-2xl shadow-sm">
          🦉
        </div>
        <p className="text-gray-700 italic font-medium">"{motivation}"</p>
      </div>

      <div className="w-full mt-auto pt-10">
        <button
          onClick={handleComplete}
          disabled={isCompletedToday}
          className={`w-full py-5 rounded-2xl font-bold text-xl duo-button-shadow transition-all ${
            isCompletedToday 
              ? 'bg-gray-200 text-gray-400 cursor-default' 
              : 'bg-[#58CC02] hover:bg-[#46A302] text-white'
          }`}
        >
          {isCompletedToday ? 'CHECKED IN TODAY!' : 'CHECK IN'}
        </button>
      </div>
    </div>
  );
};

export default Detail;
