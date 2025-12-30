'use client';

import { RxAvatar } from 'react-icons/rx';

import SearchHistoryTable from '@/components/SearchHistoryTable';
import BookPreviewCard from '@/components/book/BookPreviewCard';
import Spinner from '@/components/ui/Spinner';
import {
  useGetCurrentUserQuery,
  useGetUserActivityQuery,
} from '@/lib/api/authApi';

const Profile = () => {
  const { data, isLoading, isError } = useGetCurrentUserQuery();
  // const { data: dataLogs } = useGetUserActivityQuery();
  const { data: dataLogs, refetch } = useGetUserActivityQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  if (isLoading) return <Spinner />;

  if (isError)
    return (
      <div className="text-center text-red-500">Failed to load user data</div>
    );

  if (!data?.user)
    return (
      <div className="text-center text-gray-500">No user data available</div>
    );

  const user = data.user;

  return (
    <div className="mx-auto flex w-full flex-col items-center justify-between gap-4 p-2 sm:p-6 lg:flex-row lg:items-start">
      <div className="flex w-full flex-col items-center gap-3 sm:w-1/3">
        <div>
          <div className="flex h-[140px] w-[140px] items-center justify-center">
            <RxAvatar color="#000" size="140px" />
          </div>
          {/* <Image
            className="h-8 w-auto sm:h-10"
            src=`${data.user.iconUrl}`
            alt="profile"
            width={131}
            height={40}
          /> */}
        </div>
        <h1 className="text-2xl font-bold">{user.name || 'Not provided'}</h1>
        <h2 className="text-lg font-medium">{user.email || 'Not provided'}</h2>
        {/* <div>Roles</div> */}
      </div>
      <div className="flex w-full flex-col items-start">
        <h2 className="mb-4 text-lg font-semibold">📑 Favorite books</h2>
        <div className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent mb-4 flex w-full flex-row gap-3 overflow-x-auto overflow-y-hidden pb-3">
          {dataLogs?.favorites
            ? dataLogs?.favorites.map((book) => (
                <BookPreviewCard key={book.id} book={book.book} />
              ))
            : 'No saved books'}
        </div>

        <h2 className="my-4 text-lg font-semibold">📄 Last seen books</h2>
        <div className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent mb-4 flex w-full flex-row gap-3 overflow-x-auto overflow-y-hidden pb-3">
          {dataLogs?.lastSeen
            ? dataLogs?.lastSeen.map((book) => (
                <BookPreviewCard key={book.id} book={book.book} />
              ))
            : 'No books last seen'}
        </div>

        <h2 className="my-4 text-lg font-semibold">🔍 Search history</h2>
        <div className="w-full">
          {dataLogs?.searchLogs ? (
            <SearchHistoryTable data={dataLogs?.searchLogs} />
          ) : (
            'No search history'
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
