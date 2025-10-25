'use client';

import { useState } from 'react';
import { FaRegStar, FaStar } from 'react-icons/fa';

import { useAddToFavoriteQuery } from '@/lib/api/bookApi';

interface FavoriteButtonProps {
  bookId?: string;
  status?: boolean;
}

export default function FavoriteButton({
  bookId,
  status,
}: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(status);

  const handleClick = async () => {};

  return (
    <button
      onClick={handleClick}
      className="ml-3 flex cursor-pointer items-center justify-center rounded-full p-1 text-xl text-yellow-500 transition-colors hover:text-yellow-400"
      aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      {favorited ? <FaStar size="2rem" /> : <FaRegStar size="2rem" />}
    </button>
  );
}
