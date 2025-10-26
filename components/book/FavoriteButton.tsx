'use client';

import { useState } from 'react';
import { FaRegStar, FaStar } from 'react-icons/fa';

import { useAddToFavoriteMutation } from '@/lib/api/bookApi';

interface FavoriteButtonProps {
  bookId?: string;
  status?: boolean;
}

export default function FavoriteButton({
  bookId,
  status = false,
}: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(status);
  const [addToFavorite, { isLoading }] = useAddToFavoriteMutation();

  const handleClick = async () => {
    try {
      // Optimistic update — одразу перемикаємо
      setFavorited((prev) => !prev);

      const response = await addToFavorite({ id: bookId! }).unwrap();

      // якщо бекенд повертає { status: true/false }, оновлюємо
      setFavorited(response.status);
    } catch (error) {
      // Якщо помилка — відкотимо зміну
      setFavorited(status);
      console.error('Failed to update favorite:', error);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`ml-3 flex cursor-pointer items-center justify-center rounded-full p-1 text-xl transition-colors ${
        favorited
          ? 'text-yellow-500 hover:text-yellow-400'
          : 'text-gray-400 hover:text-yellow-400'
      }`}
      aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      {favorited ? <FaStar size="2rem" /> : <FaRegStar size="2rem" />}
    </button>
  );
}
