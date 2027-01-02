import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { DemoVideo } from '@/components/sections/DemoVideo';
import { ReviewShield } from '@/components/sections/ReviewShield';
import { Replies } from '@/components/sections/Replies';
import { Suite } from '@/components/sections/Suite';
import { IndustryStrip } from '@/components/sections/IndustryStrip';
import { GetReviews } from '@/components/sections/GetReviews';
import { SocialProof } from '@/components/sections/SocialProof';
import { Comparison } from '@/components/sections/Comparison';
import { Pricing } from '@/components/sections/Pricing';
import { BottomCta } from '@/components/sections/BottomCta';
import { Faq } from '@/components/sections/Faq';
import { FounderNote } from '@/components/sections/FounderNote';
import { APP_STORE_URL } from '@/lib/constants';

// App structured data so Google can show Nudgli as an iPhone app with its plans.
const APP_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Nudgli',
  url: 'https://www.nudgli.app',
  description:
    'Find Google reviews that may break Google\'s rules and report them, reply to every review with a personal AI draft, and get more reviews. For any business that runs on Google reviews.',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'iOS',
  installUrl: APP_STORE_URL,
  publisher: {
    '@type': 'Organization',
    name: 'Nudgli LLC',
    url: 'https://www.nudgli.app',
    address: { '@type': 'PostalAddress', addressLocality: 'Atlanta', addressRegion: 'GA', addressCountry: 'US' },
  },
  offers: [
    { '@type': 'Offer', name: 'Monthly', price: '4.99', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Yearly', price: '39.99', priceCurrency: 'USD' },
  ],
};
export default function HomePage() {
  return (
    <>
      <Hero />
      <IndustryStrip />
      <SocialProof />
      <DemoVideo />
      <HowItWorks />
      <Suite />
      <ReviewShield />
      <GetReviews />
      <Replies />
      <Comparison />
      <Pricing />
      <Faq />
      <FounderNote />
      <BottomCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_JSON_LD) }}
      />
    </>
  );
}
