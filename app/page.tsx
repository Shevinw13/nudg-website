import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Features } from '@/components/sections/Features';
import { ReviewShield } from '@/components/sections/ReviewShield';
import { SocialProof } from '@/components/sections/SocialProof';
import { Comparison } from '@/components/sections/Comparison';
import { Pricing } from '@/components/sections/Pricing';
import { BottomCta } from '@/components/sections/BottomCta';
import { WhatToExpect } from '@/components/sections/WhatToExpect';
import { Faq } from '@/components/sections/Faq';
import { FounderNote } from '@/components/sections/FounderNote';
export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Comparison />
      <HowItWorks />
      <Features />
      <ReviewShield />
      <WhatToExpect />
      <Pricing />
      <Faq />
      <FounderNote />
      <BottomCta />
    </>
  );
}
