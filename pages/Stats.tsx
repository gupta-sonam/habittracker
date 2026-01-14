
import React from 'react';
import { AppState } from '../types';

interface StatsProps {
  state: AppState;
}

const Stats: React.FC<StatsProps> = ({ state }) => {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-gray-800">Your Progress</h1>
        <p className="text-gray-500">You're doing great, {state.userName}!</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <StatCard label="Total Streak" value="7 Days" icon="🔥" color="text-orange-500" />
        <StatCard label="Quests Done" value={state.trackers.length.toString()} icon="✅" color="text-green-500" />
        <StatCard label="Current XP" value={state.totalXP.toString()} icon="💎" color="text-blue-500" />
        <StatCard label="Ranking" value="#42" icon="👑" color="text-yellow-500" />
      </div>

      <section className="bg-white p-6 rounded-3xl border-2 border-gray-100 duo-shadow">
        <h3 className="font-bold text-gray-700 mb-4">Milestone Badges</h3>
        <div className="flex gap-4 overflow-x-auto pb-2">
          <Badge icon="🥇" label="First Step" unlocked />
          <Badge icon="🔥" label="3 Day Burn" unlocked />
          <Badge icon="🍎" label="Health Guru" unlocked />
          <Badge icon="🏃" label="Marathoner" unlocked={false} />
          <Badge icon="💎" label="Richie Rich" unlocked={false} />
        </div>
      </section>

      <section>
        <h3 className="font-bold text-gray-700 mb-4">Consistency Map</h3>
        <div className="bg-white p-4 rounded-3xl border-2 border-gray-100 duo-shadow">
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }).map((_, i) => (
              <div 
                key={i} 
                className={`aspect-square rounded-md ${
                  Math.random() > 0.6 ? 'bg-green-500' : 'bg-gray-100'
                }`}
              ></div>
            ))}
          </div>
          <p className="text-center text-[10px] font-bold text-gray-400 mt-3 uppercase tracking-widest">Past 28 Days</p>
        </div>
      </section>
    </div>
  );
};

const StatCard: React.FC<{ label: string, value: string, icon: string, color: string }> = ({ label, value, icon, color }) => (
  <div className="bg-white p-4 rounded-2xl border-2 border-gray-100 duo-shadow">
    <div className="flex items-center gap-2 mb-1">
      <span className="text-xl">{icon}</span>
      <span className="text-xs font-bold text-gray-400 uppercase">{label}</span>
    </div>
    <p className={`text-xl font-bold ${color}`}>{value}</p>
  </div>
);

const Badge: React.FC<{ icon: string, label: string, unlocked: boolean }> = ({ icon, label, unlocked }) => (
  <div className={`flex flex-col items-center min-w-[80px] ${unlocked ? '' : 'opacity-30 grayscale'}`}>
    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-2 border-2 border-gray-100">
      {icon}
    </div>
    <span className="text-[10px] font-bold text-gray-600 text-center">{label}</span>
  </div>
);

export default Stats;
