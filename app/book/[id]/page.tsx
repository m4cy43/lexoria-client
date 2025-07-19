import mockData from '@/utils/library_books_data.json';
import { MdMenuBook } from 'react-icons/md';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import BookInfoRow from '@/components/BookInfoRow';

interface BookPageProps {
  params: Promise<{ id: string }>;
}

const BookPage = async ({ params }: BookPageProps) => {
  const { id } = await params;
  const bookData = mockData.books.find((book) => book.id === id);

  return (
    <div className="h-full flex flex-col px-0 md:px-4 py-2">
      <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start">
        <div className="h-[500px] w-[320px] bg-(--p2-gray-300) rounded-2xl overflow-hidden shadow-lg border border-(--p2-gray-400)">
          <div className="w-full h-full flex justify-center items-center">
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
        <div className="pl-0 lg:pl-10 py-3.5 lg:py-0">
          <h1 className="text-2xl font-bold mb-2">{bookData?.title}</h1>
          <p className="text-[1.1em] mb-3">
            <span>{bookData?.author}</span>
            {/* {bookData?.co_authors && bookData.co_authors.length > 0 && (
              <span>, {bookData.co_authors.join(', ')}</span>
            )} */}
          </p>

          <div className="mb-3 capitalize flex-row flex-wrap">
            <Badge className="text-[1em]" variant="default">
              {bookData?.genre}
            </Badge>{' '}
            &nbsp;
            {/* {bookData?.subgenre && bookData.subgenre.length > 0 && (
              <Badge className="text-[1em]" variant="secondary"></Badge>
            )} */}
            <Badge className="text-[1em] bg-(--p2-gray-200)" variant="outline">
              {bookData?.subgenre}
            </Badge>
          </div>

          <div className="space-y-2 mb-3">
            <BookInfoRow label="Publisher" value={bookData?.publisher} />
            <BookInfoRow label="Pages" value={bookData?.pages?.toString()} />
            <BookInfoRow label="Language" value={bookData?.original_language} />
            {/* Rating, publication_date, isbn, keywords */}
          </div>

          <div className="text-[1.1em]">{bookData?.description}</div>
        </div>
      </div>

      <div>{/* recommendations / related books / you may also like */}</div>
    </div>
  );
};

export default BookPage;
