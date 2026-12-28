import type { Metadata } from 'next';
import { ReviewCheck } from '@/components/sections/ReviewCheck';

// Personal links from cold email. Never indexed.
export const metadata: Metadata = {
  title: 'Your free Google review check | Nudgli',
  description: 'See how your Google reviews compare with the top businesses near you.',
  robots: { index: false, follow: false },
};

export default async function CheckPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10 md:py-16">
      <ReviewCheck code={code} />
    </div>
  );
}
