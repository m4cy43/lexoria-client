'use client';

import Image from 'next/image';
import { MdMenuBook } from 'react-icons/md';

import BookDescription from '@/components/book/BookDescription';
import BookInfoRow from '@/components/book/BookInfoRow';
import BookPreviewCard from '@/components/book/BookPreviewCard';
import FavoriteButton from '@/components/book/FavoriteButton';
import Spinner from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/badge';
import { useGetBookQuery } from '@/lib/api/bookApi';

interface BookPageContentProps {
  id: string;
}

const BookPageContent = ({ id }: BookPageContentProps) => {
  const { data, isLoading } = useGetBookQuery({ id });

  if (isLoading) return <Spinner />;

  return (
    <div className="flex h-full flex-col px-0 py-2 md:px-4">
      <div className="flex flex-col items-center justify-center lg:flex-row lg:items-start">
        <div className="h-[500px] w-[320px] overflow-hidden rounded-2xl border border-(--p2-gray-400) bg-(--p2-gray-300) shadow-lg">
          {data?.imageUrl ? (
            <Image
              className="h-full w-full object-cover"
              src={data.imageUrl}
              alt="book cover"
              width={320}
              height={500}
              priority
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <MdMenuBook className="text-8xl text-gray-400" />
            </div>
          )}
        </div>
        <div className="py-3.5 pl-0 lg:py-0 lg:pl-10">
          <div className="mb-2 flex w-full flex-row items-center justify-between">
            <h1 className="text-2xl font-bold">{data?.title}</h1>
            <FavoriteButton bookId={data?.id} isFavorite={data?.isFavorite} />
          </div>

          <p className="mb-3 text-[1.1em]">
            {data?.authors && data.authors.length > 0 && (
              <span>{data.authors.map((el) => el.name).join(', ')}</span>
            )}
          </p>

          <div className="mb-3 flex-row flex-wrap capitalize">
            <Badge className="text-[1em]" variant="default">
              {data?.categories && data.categories.length > 0 && (
                <span>{data.categories.map((el) => el.name).join(', ')}</span>
              )}
            </Badge>
          </div>

          <div className="mb-3 space-y-2">
            <BookInfoRow label="Publisher" value={data?.publisher?.name} />
            <BookInfoRow label="Publish date" value={data?.publishedDate} />
          </div>

          <BookDescription description={data?.description} />
        </div>
      </div>

      {/* Recommendations */}
      {data?.similarBooks && data?.similarBooks.length && (
        <div className="mt-10 flex flex-col items-center justify-center">
          <h3 className="mb-5 text-xl font-semibold">📚 Recommendations</h3>
          <div className="grid w-full max-w-6xl grid-cols-2 justify-items-center gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 md:gap-5 lg:grid-cols-5 lg:gap-3">
            {data.similarBooks.map((book) => (
              <BookPreviewCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookPageContent;
