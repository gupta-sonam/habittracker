
import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 w-full max-w-md bg-white border-t-2 border-gray-200 h-20 flex items-center justify-around px-2 z-[60]">
      <NavItem to="/" icon="🏠" label="Home" />
      <NavItem to="/library" icon="📖" label="Hub" />
      <NavItem to="/stats" icon="🏆" label="Quest" />
      <NavItem to="/profile" icon="👤" label="Profile" />
    </nav>
  );
};

const NavItem: React.FC<{ to: string, icon: string, label: string }> = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex flex-col items-center justify-center transition-all duration-200 w-16 h-16 rounded-xl ${
        isActive ? 'bg-blue-50 border-2 border-blue-400 text-blue-500' : 'text-gray-400'
      }`
    }
  >
    <span className="text-2xl">{icon}</span>
    <span className="text-[10px] font-bold uppercase mt-1">{label}</span>
  </NavLink>
);

export default BottomNav;
