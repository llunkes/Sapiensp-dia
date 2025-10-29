import React, { useState } from 'react';
import { ViewMode } from '../types';
import { CopyIcon, CheckIcon } from './icons';

interface ArticleToolbarProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  articleContent: string;
}

export const ArticleToolbar: React.FC<ArticleToolbarProps> = ({ viewMode, onViewModeChange, articleContent }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(articleContent).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(err => console.error('Failed to copy text: ', err));
    };

  return (
    <div className="flex items-center justify-between p-2 bg-slate-100 dark:bg-sapiens-blue-900 rounded-t-lg border-b border-slate-200 dark:border-sapiens-blue-700 sticky top-[80px] z-40">
      <div className="flex gap-2">
        <button
          onClick={() => onViewModeChange('student')}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
            viewMode === 'student'
              ? 'bg-sapiens-gold-500 text-sapiens-blue-900'
              : 'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-sapiens-blue-700'
          }`}
        >
          Estudante
        </button>
        <button
          onClick={() => onViewModeChange('researcher')}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
            viewMode === 'researcher'
              ? 'bg-sapiens-gold-500 text-sapiens-blue-900'
              : 'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-sapiens-blue-700'
          }`}
        >
          Pesquisador
        </button>
      </div>
      <button onClick={handleCopy} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-sapiens-blue-700 transition-colors text-slate-500 dark:text-slate-400" aria-label="Copiar conteúdo">
        {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5" />}
      </button>
    </div>
  );
};
