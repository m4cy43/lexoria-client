import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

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
