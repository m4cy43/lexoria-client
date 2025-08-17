'use client';

import { useRouter } from 'next/navigation';
import { IoLogOut } from 'react-icons/io5';

import { useLogoutMutation } from '@/lib/api/authApi';

export default function LogoutButton() {
  const [logout, { isLoading }] = useLogoutMutation();
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await logout().unwrap();
      router.push('/sign-in');
      console.log('logout successful');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <button
      id="logout-btn"
      onClick={handleLogout}
      className="cursor-pointer disabled:opacity-50"
      disabled={isLoading}
    >
      <IoLogOut size="1.6rem" />
    </button>
  );
}
