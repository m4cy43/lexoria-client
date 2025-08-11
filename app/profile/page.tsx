'use client';
import React, { useEffect } from 'react';
import { useGetCurrentUserQuery } from '@/lib/api/authApi';

// Example
const SimpleProfile: React.FC = () => {
  const { data, isLoading } = useGetCurrentUserQuery();

  useEffect(() => {
    console.log(data);
  }, [data]);

  if (isLoading) return <div>Loading...</div>;

  if (!data) return <div>No user data</div>;

  const user = data.user;

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>

      <div className="space-y-3">
        <div>
          <label className="text-gray-600 text-sm">Name:</label>
          <p className="font-medium">{user.name || 'Not provided'}</p>
        </div>

        <div>
          <label className="text-gray-600 text-sm">Email:</label>
          <p className="font-medium">{user.email}</p>
        </div>

        <div>
          <label className="text-gray-600 text-sm">ID:</label>
          <p className="font-mono text-sm">{user.id}</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleProfile;
