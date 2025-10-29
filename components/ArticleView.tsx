import React, { useState } from 'react';
import { Article, ViewMode } from '../types';
import { ArticleToolbar } from './ArticleToolbar';
import { StudentModeView } from './StudentModeView';
import { ResearcherModeView } from './ResearcherModeView';
import { Feedback } from './Feedback';
import { AdPlaceholder } from './AdPlaceholder';

interface ArticleViewProps {
  article: Article;
}

export const ArticleView: React.FC<ArticleViewProps> = ({ article }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('student');

  const handleFeedbackSubmit = (articleId: number, rating: number, comment: string) => {
    console.log('Feedback submitted:', { articleId, rating, comment });
    // In a real application, this data would be sent to a backend service.
  };
  
  const contentToCopy = viewMode === 'student' ? article.conteudo_reescrito || '' : article.conteudo_original;

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 bg-white dark:bg-sapiens-blue-800 rounded-lg shadow-xl overflow-hidden animate-fade-in">
      <h2 className="text-3xl font-bold text-center py-6 px-4 bg-sapiens-blue-800 dark:bg-sapiens-blue-900 text-white">
        {article.titulo_original}
      </h2>

      <ArticleToolbar 
        viewMode={viewMode} 
        onViewModeChange={setViewMode}
        articleContent={contentToCopy}
      />

      <div className="p-6 md:p-8">
        {viewMode === 'student' ? (
          <StudentModeView article={article} />
        ) : (
          <ResearcherModeView article={article} />
        )}
      </div>

      <div className="px-6 md:px-8">
        <AdPlaceholder type="banner" />
      </div>

      <div className="p-6 md:p-8 bg-slate-50 dark:bg-sapiens-blue-900/50">
        <Feedback articleId={article.id} onSubmit={handleFeedbackSubmit} />
      </div>
    </div>
  );
};
