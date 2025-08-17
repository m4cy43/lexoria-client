'use client';

import Image from 'next/image';
import React, { useEffect } from 'react';
import { RxAvatar } from 'react-icons/rx';

import Spinner from '@/components/ui/Spinner';
import { useGetCurrentUserQuery } from '@/lib/api/authApi';

// Example
const Profile: React.FC = () => {
  const { data, isLoading } = useGetCurrentUserQuery();

  useEffect(() => {
    console.log(data);
  }, [data]);

  if (isLoading) return <Spinner />;

  if (!data) return <div>No user data</div>;

  const user = data.user;

  return (
    <div className="mx-auto flex w-full flex-col justify-between gap-4 p-2 sm:flex-row sm:p-6">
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
        <div>Roles</div>
      </div>
      <div className="w-full min-w-80 rounded-lg bg-white p-3 shadow-md sm:w-2/3">
        <div>Some info</div>
      </div>
    </div>
  );
};

export default Profile;
