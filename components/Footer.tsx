
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-sapiens-blue-800 mt-12 py-6 border-t border-gray-200 dark:border-sapiens-blue-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} Sapienspedia. Todos os direitos reservados.</p>
        <p className="text-sm mt-1">Conhecimento reescrito para o futuro.</p>
      </div>
    </footer>
  );
};
   