import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Article } from '../types';

interface StudentModeViewProps {
  article: Article;
}

export const StudentModeView: React.FC<StudentModeViewProps> = ({ article }) => {
  return (
    <div className="prose dark:prose-invert max-w-none prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-headings:text-sapiens-blue-900 dark:prose-headings:text-white">
        <ReactMarkdown>
            {article.conteudo_reescrito || ''}
        </ReactMarkdown>
    </div>
  );
};
