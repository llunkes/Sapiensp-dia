import React from 'react';

interface AdPlaceholderProps {
  type: 'leaderboard' | 'banner';
}

const adStyles = {
  leaderboard: 'w-full max-w-4xl h-24 md:h-32',
  banner: 'w-full h-24',
};

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ type }) => {
  return (
    <div className="flex items-center justify-center mt-12 animate-fade-in">
      <div
        className={`flex items-center justify-center bg-gray-200 dark:bg-sapiens-blue-800/50 border-2 border-dashed border-gray-400 dark:border-sapiens-blue-700 rounded-lg ${adStyles[type]}`}
      >
        <p className="text-gray-500 dark:text-gray-400 font-semibold text-center px-4">
          Espaço para Publicidade ({type})
        </p>
      </div>
    </div>
  );
};
