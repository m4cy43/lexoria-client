import Image from 'next/image';
import { MdMenuBook } from 'react-icons/md';

import BookDescription from '@/components/book/BookDescription';
import BookInfoRow from '@/components/book/BookInfoRow';
import { Badge } from '@/components/ui/badge';
import mockData from '@/utils/library_books_data.json';

interface BookPageProps {
  params: Promise<{ id: string }>;
}

const BookPage = async ({ params }: BookPageProps) => {
  const { id } = await params;
  // const bookData = mockData.books.find((book) => book.id === id);
  const bookData = mockData.books.find((book) => book.id === id);

  return (
    <div className="flex h-full flex-col px-0 py-2 md:px-4">
      <div className="flex flex-col items-center justify-center lg:flex-row lg:items-start">
        <div className="h-[500px] w-[320px] overflow-hidden rounded-2xl border border-(--p2-gray-400) bg-(--p2-gray-300) shadow-lg">
          <div className="flex h-full w-full items-center justify-center">
            <MdMenuBook className="text-8xl text-(--p2-gray-800)" />
          </div>
          {/* {bookData?.imageUrl ? (
            <Image
              className="w-full h-full object-cover"
              src={bookData.imageUrl}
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
            <div className="w-full h-full flex justify-center items-center">
              <MdMenuBook className="text-8xl text-gray-400" />
            </div>
          )} */}
        </div>
        <div className="py-3.5 pl-0 lg:py-0 lg:pl-10">
          <h1 className="mb-2 text-2xl font-bold">{bookData?.title}</h1>
          <p className="mb-3 text-[1.1em]">
            <span>{bookData?.author}</span>
            {/* {bookData?.co_authors && bookData.co_authors.length > 0 && (
              <span>, {bookData.co_authors.join(', ')}</span>
            )} */}
          </p>

          <div className="mb-3 flex-row flex-wrap capitalize">
            <Badge className="text-[1em]" variant="default">
              {bookData?.genre}
            </Badge>{' '}
            &nbsp;
            {/* {bookData?.subgenre && bookData.subgenre.length > 0 && (
              <Badge className="text-[1em]" variant="secondary"></Badge>
            )} */}
            <Badge className="bg-(--p2-gray-200) text-[1em]" variant="outline">
              {bookData?.subgenre}
            </Badge>
          </div>

          <div className="mb-3 space-y-2">
            <BookInfoRow label="Publisher" value={bookData?.publisher} />
            <BookInfoRow label="Pages" value={bookData?.pages?.toString()} />
            <BookInfoRow label="Language" value={bookData?.original_language} />
            {/* Rating, publication_date, isbn, keywords */}
          </div>

          <BookDescription description={bookData?.description} />
        </div>
      </div>

      <div>{/* recommendations / related books / you may also like */}</div>
    </div>
  );
};

export default BookPage;
