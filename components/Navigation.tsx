
import React from 'react';
import { Home, Calendar, MessageSquare, User, Bot } from 'lucide-react';
import { Screen } from '../types';

interface NavigationProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeScreen, onNavigate }) => {
  const navItems = [
    { icon: Home, screen: Screen.HOME },
    { icon: Calendar, screen: Screen.CONSULTATIONS },
    { icon: Bot, screen: Screen.ASSISTANT },
    { icon: MessageSquare, screen: Screen.MESSAGES },
    { icon: User, screen: Screen.PROFILE },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-4 flex justify-between items-center z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeScreen === item.screen;
        return (
          <button
            key={item.screen}
            onClick={() => onNavigate(item.screen)}
            className={`p-2 transition-all duration-300 rounded-2xl ${
              isActive ? 'bg-[#4FD1C5] text-white' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Icon size={24} />
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
