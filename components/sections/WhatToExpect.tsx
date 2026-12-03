import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const STEPS = [
  {
    title: "Sign up",
    description: "Download Nudgli and connect your Google listing. Takes about 2 minutes.",
  },
  {
    title: "Explore Review Shield free for 7 days",
    description: "See your Google rating and any negative reviews that may break Google's rules, right away. We walk you through reporting eligible ones to Google for removal.",
  },
  {
    title: "Choose a plan",
    description: "Pick the plan that fits your business. Texting starts with your first payment.",
  },
  {
    title: "Your number is approved in 1–2 business days",
    description: "We register your own local number with the carriers. Fill in your business details once and we handle the rest.",
  },
  {
    title: "Start texting",
    description: "Send your first review request and watch the ratings come in.",
  },
];

export function WhatToExpect() {
  return (
    <SectionWrapper id="what-to-expect" background="white">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            What to Expect
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            From signup to your first review request, here&apos;s how getting started works.
          </p>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll animation="fade-slide-up" delay={150}>
        <ol className="max-w-2xl mx-auto">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0">
              {i < STEPS.length - 1 && (
                <span aria-hidden="true" className="absolute left-5 top-10 bottom-0 w-px bg-teal/30" />
              )}
              <span className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-teal text-white font-bold">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="font-semibold text-navy text-lg">{step.title}</h3>
                <p className="mt-1 text-gray-500 leading-relaxed">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
