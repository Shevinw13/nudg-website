import type { Metadata } from 'next';
import { howToMetadata } from '@/lib/metadata';
import { HowToPlayer } from '@/components/ui/HowToPlayer';
import { AppStoreBadge } from '@/components/ui/AppStoreBadge';
import { HOW_TO_VIDEO } from '@/lib/howto';

export const metadata: Metadata = howToMetadata;

export default function HowToPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 md:py-16">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl md:text-5xl font-bold text-navy">How to use Nudgli</h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
          Every feature, step by step, in {HOW_TO_VIDEO.length}. Open Nudgli on your phone, follow along, and pause
          anytime. Just need one thing? Pick a topic to jump straight to it.
        </p>
        <p className="mt-3 text-base text-gray-500">
          The same video is in the app under Settings → How to use Nudgli.
        </p>
      </div>

      <HowToPlayer />

      <div className="mt-14 flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="text-lg font-semibold text-navy">Don&apos;t have Nudgli yet?</p>
        <AppStoreBadge />
      </div>
      <p className="mt-4 text-sm text-gray-500">
        Questions? Email <a href="mailto:support@nudgli.app" className="text-teal font-medium">support@nudgli.app</a>.
      </p>
    </div>
  );
}
