
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Tracker } from '../types';

interface PathNodeProps {
  tracker: Tracker;
  offset: number;
}

const PathNode: React.FC<PathNodeProps> = ({ tracker, offset }) => {
  const navigate = useNavigate();
  const isCompletedToday = tracker.lastCompleted === new Date().toISOString().split('T')[0];

  return (
    <div 
      className="relative flex flex-col items-center mb-8 w-full"
      style={{ transform: `translateX(${offset}px)` }}
    >
      <div 
        onClick={() => navigate(`/tracker/${tracker.id}`)}
        className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl cursor-pointer transition-transform active:scale-95 border-b-8 ${
          isCompletedToday 
            ? 'bg-[#58CC02] border-[#46A302]' 
            : 'bg-white border-gray-200'
        }`}
        style={!isCompletedToday ? { borderBottomColor: '#E5E5E5' } : {}}
      >
        <span>{tracker.icon}</span>
        {isCompletedToday && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white">
            <span className="text-xs">⭐</span>
          </div>
        )}
      </div>
      
      <div className="mt-3 bg-white px-3 py-1 rounded-xl shadow-sm border border-gray-100">
        <p className="text-sm font-bold text-gray-700">{tracker.name}</p>
      </div>

      <div className="absolute -z-10 w-2 h-16 bg-gray-200 top-20"></div>
    </div>
  );
};

export default PathNode;
