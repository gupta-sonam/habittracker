
import React from 'react';

interface HeaderProps {
  xp: number;
}

const Header: React.FC<HeaderProps> = ({ xp }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-[#58CC02] rounded-xl flex items-center justify-center text-white text-xl duo-shadow font-bold">
          H
        </div>
        <span className="font-bold text-xl text-gray-700 tracking-tight">HabitQuest</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
          <span className="text-orange-500">🔥</span>
          <span className="font-bold text-orange-600">7</span>
        </div>
        <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          <span className="text-blue-500">💎</span>
          <span className="font-bold text-blue-600">{xp}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
