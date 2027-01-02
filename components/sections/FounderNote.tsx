import Image from "next/image";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const FOUNDER_PHOTO_SRC = "/images/shevin-founder.jpg";

function FounderAvatar() {
  if (FOUNDER_PHOTO_SRC) {
    return (
      <Image
        src={FOUNDER_PHOTO_SRC}
        alt="Shevin, founder of Nudgli"
        width={96}
        height={96}
        className="w-24 h-24 rounded-full object-cover border-[3px] border-navy shadow-[3px_3px_0_0_#0B1D3A]"
      />
    );
  }
  return (
    <div
      className="w-24 h-24 rounded-full bg-mint text-teal font-bold flex items-center justify-center text-3xl border-[3px] border-navy shadow-[3px_3px_0_0_#0B1D3A]"
      aria-hidden="true"
    >
      S
    </div>
  );
}

export function FounderNote() {
  return (
    <SectionWrapper id="founder-note" background="white">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-teal uppercase tracking-wide text-center">
            A note from our founder
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy text-center">
            Why I built Nudgli
          </h2>

          <div className="mt-10 rounded-3xl bg-mint/60 ring-1 ring-teal/10 p-8 md:p-10 text-navy/80 leading-relaxed">
            <div className="flex flex-col items-center text-center mb-6">
              <FounderAvatar />
            </div>
            <div className="space-y-5">
              <p className="text-xl md:text-2xl font-semibold text-navy leading-snug">
                My grandfather built a restaurant on word of mouth. People came back because of how he treated them, and then they told their friends.
              </p>
              <p>
                My family in the trades and construction works the same way. They show up, do the job right, and count on happy customers to pass their name along. For a long time, that was enough.
              </p>
              <p>
                Now the next customer checks Google first. A crew that does careful work can lose the call over one review from someone who was never a customer, or a competitor&apos;s fake 1-star. Most owners don&apos;t know which reviews Google will take down, or how to ask.
              </p>
              <p>
                That&apos;s the gap Nudgli fills. It spots the reviews that may break Google&apos;s rules and walks you through reporting them. For real customers, good or bad, it helps you reply like you would in person. And it makes asking every customer for a review take seconds, so your stars match your work.
              </p>
              <p>
                Nudgli is a small business too. It&apos;s me, here in Atlanta. If something isn&apos;t working or you have an idea, email me at{" "}
                <a href="mailto:support@nudgli.app" className="font-semibold text-teal underline underline-offset-2">support@nudgli.app</a>. I read every one.
              </p>
              <p className="pt-2 text-base font-semibold text-navy">Shevin, Founder of Nudgli</p>
            </div>
          </div>

        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
