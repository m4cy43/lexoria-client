import Image from 'next/image';
import Link from 'next/link';
import { MdMenuBook } from 'react-icons/md';

import { Badge } from '@/components/ui/badge';
import { Book } from '@/lib/types';

interface BookPreviewCardProps {
  book: Book;
}

export default function BookPreviewCard({ book }: BookPreviewCardProps) {
  return (
    <Link href={`/book/${book.id}`}>
      <div className="flex w-[150px] flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-2 shadow-md transition hover:shadow-md sm:w-[160px] md:w-[180px]">
        <div className="h-[180px] w-full overflow-hidden rounded-lg bg-gray-100">
          {book.imageUrl ? (
            <Image
              src={book.imageUrl}
              alt={book.title}
              width={180}
              height={180}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <MdMenuBook className="text-4xl text-gray-400" />
            </div>
          )}
        </div>

        <div className="flex flex-col items-center text-center">
          <h4 className="line-clamp-2 text-sm font-semibold">{book.title}</h4>
          {book.categories && book.categories.length > 0 && (
            <Badge className="mt-1 text-xs capitalize" variant="outline">
              {book.categories.map((el) => el.name).join(', ')}
            </Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
