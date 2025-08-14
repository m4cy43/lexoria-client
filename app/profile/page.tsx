'use client';
import React, { useEffect } from 'react';
import { useGetCurrentUserQuery } from '@/lib/api/authApi';
import Spinner from '@/components/ui/Spinner';
import Image from 'next/image';
import { RxAvatar } from 'react-icons/rx';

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
    <div className="p-2 sm:p-6 mx-auto flex w-full flex-col sm:flex-row justify-between gap-4">
      <div className="w-full sm:w-1/3 flex flex-col items-center gap-3">
        <div>
          <div className="w-[140px] h-[140px] flex items-center justify-center  ">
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
      <div className="bg-white rounded-lg shadow-md p-3 w-full sm:w-2/3 min-w-80">
        <div>Some info</div>
      </div>
    </div>
  );
};

export default Profile;
