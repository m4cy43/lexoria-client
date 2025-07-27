import type { Metadata } from 'next';
import Image from 'next/image';
import RegistrationForm from '@/components/auth/RegistrationForm';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '📝 Sign Up – Lexoria | Library management and book search system',
  robots: 'noindex, nofollow',
};

export default function RegistrationPage() {
  return (
    <div className="flex flex-col h-screen justify-center items-center">
      <div className="mb-6">
        <Image
          className="h-10 w-auto sm:h-12"
          src="/logo.svg"
          alt="Lexoria Logo"
          width={158}
          height={48}
        />
      </div>
      <RegistrationForm />
      <div className="mt-4">
        Already have an account?{' '}
        <Link className="text-blue-500" href="/sign-in">
          Sign In
        </Link>
      </div>
    </div>
  );
}
