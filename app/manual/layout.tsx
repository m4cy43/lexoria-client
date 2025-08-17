import type { Metadata } from 'next';

import SiteLayout from '@/components/ui/SiteLayout';

export const metadata: Metadata = {
  title: '📋 Manual | Lexoria',
};

export default function ManualLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteLayout headerProps={{ isManual: true }}>{children}</SiteLayout>;
}
