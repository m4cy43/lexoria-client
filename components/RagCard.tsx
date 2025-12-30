import Image from 'next/image';
import Link from 'next/link';
import { MdMenuBook } from 'react-icons/md';

import { RecommendedBook } from '@/lib/types';

interface RagCardProps {
  book: RecommendedBook;
}

const RagCard: React.FC<RagCardProps> = ({ book }) => {
  const { id, title, reason, imageUrl, authors, categories } = book;

  return (
    <div className="bg-muted flex w-4xl max-w-4xl flex-col items-center gap-3 rounded-2xl border border-gray-400 p-4 shadow-md sm:flex-row">
      <div className="flex h-full w-48 items-center justify-center overflow-hidden rounded-2xl border border-(--p2-gray-400) bg-(--p2-gray-300) shadow-lg">
        {imageUrl ? (
          <Image
            className="object-cover"
            src={imageUrl}
            alt="book cover"
            width={192}
            height={300}
            priority
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        ) : (
          <div className="flex h-full w-60 items-center justify-center">
            <MdMenuBook className="text-8xl text-gray-400" />
          </div>
        )}
      </div>

      <div className="flex w-full flex-col justify-between">
        <h2 className="mb-1 text-xl font-semibold">{title}</h2>
        <h3 className="font-semibold">
          {categories.map((c) => c.name).join(', ')}
        </h3>
        <h4 className="font-semibold">
          {authors.map((a) => a.name).join(', ')}
        </h4>
        <p className="mb-4 break-words">{reason}</p>

        <Link
          href={`/book/${id}`}
          className="w-fit cursor-pointer rounded-md bg-(--p2-gray-700) p-2 transition-all"
        >
          <span className="font-medium text-white">Go to the book page</span>
        </Link>
      </div>
    </div>
  );
};

export default RagCard;
