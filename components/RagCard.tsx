import Image from 'next/image';
import Link from 'next/link';
import { MdMenuBook } from 'react-icons/md';

interface RagCardProps {
  id: string;
  title: string;
  reason: string;
}

const RagCard: React.FC<RagCardProps> = ({ id, title, reason }) => {
  return (
    <div className="bg-muted flex w-full max-w-2xl flex-col gap-5 rounded-2xl border border-(--p2-gray-400) p-4 shadow-md sm:flex-row">
      <div className="h-[275px] w-[180px] overflow-hidden rounded-2xl border border-(--p2-gray-400) bg-(--p2-gray-300) shadow-lg">
        {/* {data?.imageUrl ? (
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
        )} */}

        <div className="flex h-full w-full items-center justify-center">
          <MdMenuBook className="text-8xl text-gray-400" />
        </div>
      </div>

      <div className="flex-col pt-4">
        <h2 className="mb-1 text-3xl font-semibold">Title</h2>
        <p className="">reason</p>

        <p>Go to the book`s page</p>
        {/* <Link href={}>Go to the book`s page</Link> */}
      </div>
    </div>
  );
};

export default RagCard;
