'use client';

import { useState } from 'react';
import { FaRegStar, FaStar } from 'react-icons/fa';

import { useAddToFavoriteMutation } from '@/lib/api/bookApi';

interface FavoriteButtonProps {
  bookId?: string;
  isFavorite?: boolean;
}

export default function FavoriteButton({
  bookId,
  isFavorite = false,
}: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(isFavorite);
  const [addToFavorite, { isLoading }] = useAddToFavoriteMutation();

  const handleClick = async () => {
    if (!bookId || isLoading) return;

    try {
      await addToFavorite({ id: bookId }).unwrap();

      // Optimistic update
      setFavorited((prev) => !prev);
    } catch (error) {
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
