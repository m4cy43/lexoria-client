import type { Metadata } from 'next';

import SiteLayout from '@/components/ui/SiteLayout';

export const metadata: Metadata = {
  title: '👤 My Profile | Lexoria',
};

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteLayout headerProps={{ isProfile: true }}>{children}</SiteLayout>;
}
