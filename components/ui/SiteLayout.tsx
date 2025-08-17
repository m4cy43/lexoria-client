import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function SiteLayout({
  children,
  headerProps,
}: Readonly<{
  children: React.ReactNode;
  headerProps: {
    isProfile?: boolean;
    isManual?: boolean;
    isBookPage?: boolean;
  };
}>) {
  return (
    <>
      <Header {...headerProps} />
      <main className="flex-1 p-5">{children}</main>
      <Footer />
    </>
  );
}
