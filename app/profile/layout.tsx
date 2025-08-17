import type { Metadata } from 'next';

import Footer from '@/components/Footer';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'My Profile | Lexoria',
};

export default function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header isProfile={true} />
      <main className="flex-1 p-5">{children}</main>
      <Footer />
    </>
  );
}
