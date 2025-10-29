
import React from 'react';
import { MOCK_DATABASE } from '../constants';

interface ExploreSectionProps {
    onSearch: (term: string) => void;
}

export const ExploreSection: React.FC<ExploreSectionProps> = ({ onSearch }) => {

  const exploreArticles = MOCK_DATABASE;

  return (
    <section className="mt-16 text-center">
      <h2 className="text-3xl font-bold text-sapiens-blue-900 dark:text-white mb-8">Explore Nossos Artigos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {exploreArticles.map(article => (
          <div
            key={article.id}
            onClick={() => onSearch(article.titulo_original)}
            className="bg-white dark:bg-sapiens-blue-800 p-6 rounded-lg shadow-lg hover:shadow-xl dark:hover:shadow-sapiens-blue-700/50 cursor-pointer transition-all transform hover:-translate-y-1"
          >
            <h3 className="text-xl font-bold text-sapiens-gold-500 mb-2">{article.titulo_original}</h3>
            <p className="text-slate-600 dark:text-slate-300">
              {article.conteudo_original.substring(0, 100)}...
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
   