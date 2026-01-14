
import React from 'react';
import { AppState } from '../types';
import PathNode from '../components/PathNode';

interface HomeProps {
  state: AppState;
}

const Home: React.FC<HomeProps> = ({ state }) => {
  return (
    <div className="flex flex-col items-center py-6 min-h-[120vh]">
      {/* Intro Banner */}
      <div className="w-full bg-[#1CB0F6] rounded-2xl p-4 mb-12 relative overflow-hidden duo-shadow">
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl">🦉</div>
          <div>
            <h2 className="text-white font-bold text-lg">Morning, {state.userName}!</h2>
            <p className="text-blue-100 text-xs">Ready for today's streak?</p>
          </div>
        </div>
        <div className="absolute -bottom-4 -right-4 text-8xl opacity-20">🎯</div>
      </div>

      {/* The Zigzag Path */}
      <div className="flex flex-col items-center w-full max-w-[280px]">
        {state.trackers.map((tracker, index) => {
          // Calculate zigzag offset: 0, 40, 0, -40, 0...
          const cycle = index % 4;
          let offset = 0;
          if (cycle === 1) offset = 50;
          if (cycle === 3) offset = -50;

          return (
            <PathNode 
              key={tracker.id} 
              tracker={tracker} 
              offset={offset} 
            />
          );
        })}

        {/* Placeholder for "Add More" */}
        <div className="w-16 h-16 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 cursor-pointer mt-4">
          <span className="text-2xl">+</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
