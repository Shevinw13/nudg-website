import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { AutoPlayVideo } from "@/components/ui/AutoPlayVideo";
import { Burst } from "@/components/sections/HowItWorks";
import { APP_STORE_URL } from "@/lib/constants";

export const SHIELD_VIDEO_LABEL =
  "25-second screen recording of the Nudgli app with an example plumbing business. Home shows two reviews that may break Google's rules. One review, which posts the owner's home address, is flagged for harassment with the reason and evidence. Report to Google shows four steps in Google's own review tool. Then a genuine 2-star review about a late technician gets a personal reply drafted for it, ready to edit and post.";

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
              See Review Shield in 25 seconds.
            </h3>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              A review posts the owner&apos;s home address. Nudgli flags it, explains which rule it breaks and shows how to report it. Then it writes a reply for a real customer&apos;s complaint.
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
            <p className="mt-4 text-center text-xs text-gray-500">Real app, example business and reviews.</p>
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
