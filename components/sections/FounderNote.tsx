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
              Nudgli was built around a simple belief: the people who work hard to take care of others deserve the opportunity to build something great for themselves.
            </p>
            <p>
              I&apos;ve always had a personal connection to small businesses. I have family in the trades and construction, and I watched my grandfather build a restaurant where reputation, customer relationships, and word of mouth meant everything.
            </p>
            <p>
              I understand how much goes into building a business. The long days, the pride in doing a job right, and the importance of every customer.
            </p>
            <p>
              But today, doing great work isn&apos;t always enough. Your online reputation can determine whether the next customer chooses you or someone else.
            </p>
            <p>
              We created Nudgli to help bridge that gap. To give hardworking service business owners simple tools to collect feedback, grow their Google reviews, and manage their reputation without adding more administrative work to their day.
            </p>
            <p className="font-semibold text-navy">
              Because the people who spend their days taking care of everyone else deserve tools that help take care of their business, too.
            </p>
            <p className="pt-2 text-base font-semibold text-navy">— Shevin, Founder of Nudgli</p>
          </div>

          <div className="mt-8 text-center">
            <p className="font-semibold text-navy">Built in Atlanta, Georgia.</p>
            <p className="mt-2 text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
              Nudgli was founded with a passion for helping independent service businesses and the people behind them. We&apos;re building tools that make it easier for small businesses to grow their reputation, earn customer trust, and compete online.
            </p>
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
