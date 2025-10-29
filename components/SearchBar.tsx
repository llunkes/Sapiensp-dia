import React, { useState } from 'react';
import { SearchIcon, LoadingIcon } from './icons';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto mt-8">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Pesquise um tópico..."
        className="w-full pl-12 pr-12 py-3 border-2 border-gray-300 dark:border-sapiens-blue-700 rounded-full bg-white dark:bg-sapiens-blue-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sapiens-gold-500 transition-colors"
        disabled={isLoading}
      />
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        <SearchIcon className="w-6 h-6" />
      </div>
      {isLoading && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <LoadingIcon className="w-6 h-6 animate-spin text-sapiens-gold-500" />
        </div>
      )}
    </form>
  );
};
