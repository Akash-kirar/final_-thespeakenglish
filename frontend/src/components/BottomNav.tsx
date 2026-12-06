import React from 'react';
import { Home, BookOpen, BookMarked, MessageSquare, Newspaper } from 'lucide-react';
import { ActiveTab } from '../types';
import { SpeaklyLogo } from './SpeaklyLogo';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  const navItems: Array<{ id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'practice', label: 'Practice', icon: MessageSquare },
    { id: 'resources', label: 'Resources', icon: Newspaper },
    { id: 'vocabulary', label: 'Vocabulary', icon: BookMarked },
  ];

  return (
    <nav id="bottom-nav-bar" aria-label="Main navigation" className="app-navigation">
      <button className="nav-brand" aria-label="TheSpeakEnglish home" onClick={() => onSelectTab('home')}>
        <SpeaklyLogo size="md" />
      </button>
      <div className="nav-links">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon className="size-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
