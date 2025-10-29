import React, { useState } from 'react';
import { StarIcon } from './icons';

interface FeedbackProps {
  articleId: number;
  onSubmit: (articleId: number, rating: number, comment: string) => void;
}

export const Feedback: React.FC<FeedbackProps> = ({ articleId, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert('Por favor, selecione uma avaliação de estrelas.');
      return;
    }
    onSubmit(articleId, rating, comment);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-4 text-center bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 rounded-lg">
        <h3 className="font-bold">Obrigado pelo seu feedback!</h3>
        <p>Sua opinião é muito importante para nós.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 border-t border-gray-200 dark:border-sapiens-blue-700 pt-6">
      <h3 className="text-xl font-bold mb-4 text-sapiens-blue-900 dark:text-white">Avalie este artigo</h3>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon
              key={star}
              className={`w-8 h-8 cursor-pointer transition-colors ${
                (hoverRating || rating) >= star
                  ? 'text-sapiens-gold-500'
                  : 'text-gray-300 dark:text-gray-600'
              }`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
            />
          ))}
        </div>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Deixe um comentário (opcional)..."
          className="w-full p-3 border border-gray-300 dark:border-sapiens-blue-700 rounded-lg bg-gray-50 dark:bg-sapiens-blue-900 focus:outline-none focus:ring-2 focus:ring-sapiens-gold-500 transition"
          rows={3}
        />
        <button
          type="submit"
          className="mt-4 px-6 py-2 bg-sapiens-gold-500 hover:bg-sapiens-gold-400 text-sapiens-blue-900 font-bold rounded-full transition-transform transform hover:scale-105"
        >
          Enviar Avaliação
        </button>
      </form>
    </div>
  );
};
