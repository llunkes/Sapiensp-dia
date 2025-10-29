import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ExploreSection } from './components/ExploreSection';
import { ArticleView } from './components/ArticleView';
import { Footer } from './components/Footer';
import { useDarkMode } from './hooks/useDarkMode';
import { Article } from './types';
import { searchWikipedia } from './services/wikipediaService';
import { rewriteArticleForStudent, analyzeArticleForResearcher } from './services/geminiService';

const App: React.FC = () => {
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const [isReviewerMode, setReviewerMode] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentArticle(null);
    try {
      const originalContent = await searchWikipedia(query);
      const tempArticle: Article = {
        id: Date.now(),
        titulo_original: query,
        conteudo_original: originalContent,
      };

      // Generate both versions in parallel
      const [rewrittenContent, analysis] = await Promise.all([
        rewriteArticleForStudent(tempArticle),
        analyzeArticleForResearcher(tempArticle)
      ]);
      
      setCurrentArticle({
        ...tempArticle,
        conteudo_reescrito: rewrittenContent,
        pontos_chave: analysis.pontos_chave,
        perguntas_frequentes: analysis.perguntas_frequentes,
        fontes: analysis.fontes
      });

    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ocorreu um erro desconhecido.');
    } finally {
      setIsLoading(false);
    }
  };

  const goHome = () => {
    setCurrentArticle(null);
    setError(null);
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-sapiens-blue-900 text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300`}>
      <Header 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode}
        goHome={goHome}
        isReviewerMode={isReviewerMode}
        toggleReviewerMode={() => setReviewerMode(prev => !prev)}
      />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-sapiens-blue-900 dark:text-white leading-tight">
            Sapienspedia
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Sua enciclopédia inteligente. Pesquise um tópico e veja a mágica acontecer.
          </p>
        </div>
        
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        
        {error && (
          <div className="mt-8 text-center p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-200 rounded-lg max-w-2xl mx-auto">
            <p>{error}</p>
          </div>
        )}

        {currentArticle ? (
          <ArticleView article={currentArticle} />
        ) : (
          !isLoading && !error && <ExploreSection onSearch={handleSearch} />
        )}
        
      </main>
      <Footer />
    </div>
  );
};

export default App;
