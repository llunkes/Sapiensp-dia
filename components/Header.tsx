import React from 'react';
import { SunIcon, MoonIcon, BookIcon, ShieldCheckIcon } from './icons';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  goHome: () => void;
  isReviewerMode: boolean;
  toggleReviewerMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleDarkMode, goHome, isReviewerMode, toggleReviewerMode }) => {
  return (
    <header className="bg-white/80 dark:bg-sapiens-blue-800/80 backdrop-blur-sm sticky top-0 z-50 shadow-md dark:shadow-sapiens-blue-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <button onClick={goHome} className="flex items-center gap-2 text-xl font-bold text-sapiens-blue-900 dark:text-white transition-transform transform hover:scale-105">
            <BookIcon className="w-8 h-8 text-sapiens-gold-500" />
            <span>Sapienspedia</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleReviewerMode}
              className={`p-2 rounded-full transition-colors ${
                isReviewerMode 
                ? 'bg-sapiens-gold-500 text-sapiens-blue-900' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-sapiens-blue-700'
              }`}
              aria-label="Toggle reviewer mode"
            >
              <ShieldCheckIcon className="w-6 h-6" />
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-sapiens-blue-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <SunIcon className="w-6 h-6 text-sapiens-gold-400" /> : <MoonIcon className="w-6 h-6 text-sapiens-blue-900" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
