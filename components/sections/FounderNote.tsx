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
                Now the next customer checks Google first. A crew that does careful work can lose the call to a crew with more stars, just because their happy customers never got around to posting. Nobody asked them.
              </p>
              <p>
                That&apos;s the gap Nudgli fills. One text after the job asks how it went. If they loved it, you send your Google link while the job is fresh. If something went wrong, you hear it from them first and get the chance to make it right.
              </p>
              <p>
                Nudgli is a small business too. It&apos;s me, here in Atlanta. If something isn&apos;t working or you have an idea, email me at{" "}
                <a href="mailto:support@nudgli.app" className="font-semibold text-teal underline underline-offset-2">support@nudgli.app</a>. I read every one.
              </p>
              <p className="pt-2 text-base font-semibold text-navy">Shevin, Founder of Nudgli</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="font-semibold text-navy">Built in Atlanta, Georgia.</p>
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
