'use client';

import Link from 'next/link';
import { FaExclamationCircle } from 'react-icons/fa';

interface ErrorPageProps {
  error: Error;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ error }) => {
  return (
    <section className="min-h-screen flex-grow">
      <div className="container m-auto max-w-2xl py-24">
        <div className="m-4 mb-4 rounded-md border bg-white px-6 py-24 shadow-md md:m-0">
          <div className="flex justify-center">
            <FaExclamationCircle className="text-8xl text-yellow-400" />
          </div>
          <div className="text-center">
            <h1 className="mt-4 mb-2 text-3xl font-bold">
              Something went wrong
            </h1>
            <p className="mb-10 text-xl text-gray-500">
              Error: {error?.message}
            </p>
            <Link
              href="/"
              className="rounded bg-blue-700 px-6 py-4 font-bold text-white hover:bg-blue-800"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
      <div className="flex-grow"></div>
    </section>
  );
};

export default ErrorPage;
