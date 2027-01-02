import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { AutoPlayVideo } from "@/components/ui/AutoPlayVideo";
import { Burst } from "@/components/sections/HowItWorks";
import { APP_STORE_URL } from "@/lib/constants";

export const SHIELD_VIDEO_LABEL =
  "15-second screen recording of the Nudgli app with an example plumbing business rated 4.2 stars. A 1-star review from someone who says they never used the company is flagged. The owner taps Report to Google and sees the steps. A card says Google took it down a few days later, and the app shows All clear with the rating up to 4.4 stars.";

// Real screen recording of the app, right under the hero so visitors see the product first.
export function DemoVideo() {
  return (
    <SectionWrapper id="how-it-works" background="mint" sectionClassName="pb-0 lg:pb-0">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block bg-amber-300 border-[2.5px] border-navy rounded-md px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-navy shadow-[3px_3px_0_0_#0B1D3A] -rotate-2">
              Watch
            </span>
            <h3 className="mt-4 text-3xl md:text-4xl font-black text-navy leading-tight">
              Watch a bad review come down.
            </h3>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              A fake 1-star shows up. You tap Report to Google. Google takes it down. Your rating goes from 4.2★ to 4.4★.
            </p>
          </div>

          <div className="relative mt-8 mx-auto w-full max-w-[300px]">
            <Burst text="PLAY!" className="-top-8 -right-8 z-10" />
            <div className="rounded-[36px] border-[6px] border-navy bg-navy overflow-hidden shadow-[8px_8px_0_0_#0B1D3A]">
              <AutoPlayVideo
                src="/videos/shield/shield-demo.mp4"
                poster="/videos/shield/shield-demo-poster.jpg"
                label={SHIELD_VIDEO_LABEL}
                className="block w-full aspect-[720/1566] object-cover"
              />
            </div>
            <p className="mt-4 text-center text-xs text-gray-500">Real app. Example business. Google decides every report.</p>
          </div>

          <div className="mt-6 text-center">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border-[2.5px] border-navy bg-white text-navy font-bold shadow-[3px_3px_0_0_#0B1D3A] hover:-translate-y-0.5 transition-transform"
            >
              Check my reviews free
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
