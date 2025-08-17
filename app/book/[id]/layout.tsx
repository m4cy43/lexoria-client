import type { Metadata } from 'next';

import SiteLayout from '@/components/ui/SiteLayout';

export const metadata: Metadata = {
  title: '📖 Book Page | Lexoria',
};

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteLayout headerProps={{ isBookPage: true }}>{children}</SiteLayout>;
}
