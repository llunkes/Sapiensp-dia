import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Article } from '../types';

interface ResearcherModeViewProps {
  article: Article;
}

export const ResearcherModeView: React.FC<ResearcherModeViewProps> = ({ article }) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold text-sapiens-blue-900 dark:text-white mb-3 border-b-2 border-sapiens-gold-500 pb-2">
          Artigo Original
        </h3>
        <div className="prose dark:prose-invert max-w-none bg-slate-50 dark:bg-sapiens-blue-900/50 p-4 rounded-md text-sm">
            <ReactMarkdown>
                {article.conteudo_original}
            </ReactMarkdown>
        </div>
      </div>
      
      {article.pontos_chave && article.pontos_chave.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-sapiens-blue-900 dark:text-white mb-3 border-b-2 border-sapiens-gold-500 pb-2">
            Pontos-Chave
          </h3>
          <ul className="list-disc list-inside space-y-2 text-slate-700 dark:text-slate-300">
            {article.pontos_chave.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      )}

      {article.perguntas_frequentes && article.perguntas_frequentes.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-sapiens-blue-900 dark:text-white mb-3 border-b-2 border-sapiens-gold-500 pb-2">
            Perguntas Frequentes
          </h3>
          <div className="space-y-4">
            {article.perguntas_frequentes.map((faq, index) => (
              <div key={index} className="p-3 bg-slate-50 dark:bg-sapiens-blue-900/50 rounded-lg">
                <p className="font-semibold text-sapiens-blue-800 dark:text-sapiens-gold-400">{faq.pergunta}</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{faq.resposta}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {article.fontes && article.fontes.length > 0 && (
         <div>
          <h3 className="text-xl font-bold text-sapiens-blue-900 dark:text-white mb-3 border-b-2 border-sapiens-gold-500 pb-2">
            Fontes
          </h3>
          <ul className="list-disc list-inside space-y-2">
            {article.fontes.map((source, index) => (
              <li key={index}>
                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-sapiens-gold-600 hover:underline dark:text-sapiens-gold-400">
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
