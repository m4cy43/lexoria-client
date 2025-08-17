import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import LoginForm from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: '🔐 Sign In – Lexoria | Library management and book search system',
  robots: 'noindex, nofollow',
};

export default function LoginPage() {
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <div className="mb-6">
        <Image
          className="h-10 w-auto sm:h-12"
          src="/logo.svg"
          alt="Lexoria Logo"
          width={158}
          height={48}
        />
      </div>
      <LoginForm />
      <div className="mt-4">
        Don&#700;t have an account?{' '}
        <Link className="text-blue-500" href="/sign-up">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
