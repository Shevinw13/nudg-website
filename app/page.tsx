import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { DemoVideo } from '@/components/sections/DemoVideo';
import { Testimonials } from '@/components/sections/Testimonials';
import { ReviewShield } from '@/components/sections/ReviewShield';
import { CustomerList } from '@/components/sections/CustomerList';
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
    'Get more Google reviews with one text, keep every customer in one simple list, and get help with unfair reviews. Built for service businesses.',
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
    { '@type': 'Offer', name: 'Starter', price: '19.99', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Growth', price: '39.99', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Pro', price: '69.99', priceCurrency: 'USD' },
  ],
};
export default function HomePage() {
  return (
    <>
      <Hero />
      <DemoVideo />
      <HowItWorks />
      <SocialProof />
      <Comparison />
      <ReviewShield />
      <CustomerList />
      <Pricing />
      <Faq />
      <Testimonials />
      <FounderNote />
      <BottomCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_JSON_LD) }}
      />
    </>
  );
}
