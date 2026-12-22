import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function FounderNote() {
  return (
    <SectionWrapper id="founder-note" background="white">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-teal uppercase tracking-wide text-center">
            A note from our founder
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy text-center">
            Why we built Nudgli
          </h2>

          <div className="mt-10 rounded-3xl bg-mint/60 ring-1 ring-teal/10 p-8 md:p-10 space-y-5 text-navy/80 leading-relaxed">
            <p className="text-xl md:text-2xl font-semibold text-navy leading-snug">
              Nudgli was built around a simple belief: the people who work hard to take care of others deserve the chance to build something great for themselves.
            </p>
            <p>
              I have family in the trades and construction, and I watched my grandfather build a restaurant where reputation and word of mouth meant everything.
            </p>
            <p>
              Today, doing great work isn&apos;t always enough. Your online reputation can decide whether the next customer picks you or someone else. Nudgli gives hardworking service business owners a simple way to collect feedback and grow their Google reviews, without adding more paperwork to the day.
            </p>
            <p className="pt-2 text-base font-semibold text-navy">— Shevin, Founder of Nudgli</p>
          </div>

          <div className="mt-8 text-center">
            <p className="font-semibold text-navy">Built in Atlanta, Georgia.</p>
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
