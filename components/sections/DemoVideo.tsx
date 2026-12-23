import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { AutoPlayVideo } from "@/components/ui/AutoPlayVideo";
import { HOW_TO_VIDEO } from "@/lib/howto";
import { Burst, STORY_VIDEO_LABEL } from "@/components/sections/HowItWorks";
// The 50-second story video, right under the hero so visitors see the product in action first.
export function DemoVideo() {
  return (
    <SectionWrapper id="how-it-works" background="mint" sectionClassName="pb-0 lg:pb-0">
      {/* 50-second story video: wide on tablet/desktop, tall on phones. Only the visible one loads. */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block bg-amber-300 border-[2.5px] border-navy rounded-md px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-navy shadow-[3px_3px_0_0_#0B1D3A] -rotate-2">
              Watch
            </span>
            <h3 className="mt-4 text-3xl md:text-4xl font-black text-navy leading-tight">
              See it in 50 seconds.
            </h3>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Follow one plumber from losing calls to a competitor to winning them, one text at a time. Then scroll down for each step.
            </p>
          </div>
          <div className="relative mt-8 mx-auto w-full max-w-[340px] md:max-w-none">
            <Burst text="PLAY!" className="-top-8 -right-4 md:-right-6 z-10" />
            <div className="rounded-2xl border-[4px] border-navy bg-navy overflow-hidden shadow-[8px_8px_0_0_#0B1D3A]">
              <AutoPlayVideo
                src="/videos/story/nudgli-story-tall.mp4"
                poster="/videos/story/poster-tall.jpg"
                label={STORY_VIDEO_LABEL}
                className="block md:hidden w-full aspect-[9/16] object-cover"
              />
              <AutoPlayVideo
                src="/videos/story/nudgli-story-wide.mp4"
                poster="/videos/story/poster-wide.jpg"
                label={STORY_VIDEO_LABEL}
                className="hidden md:block w-full aspect-video object-cover"
              />
            </div>
          </div>
          <div className="mt-8 text-center">
            <a
              href="/how-to"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border-[2.5px] border-navy bg-white text-navy font-bold shadow-[3px_3px_0_0_#0B1D3A] hover:-translate-y-0.5 transition-transform"
            >
              Watch the full step-by-step guide ({HOW_TO_VIDEO.length})
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </AnimateOnScroll>

    </SectionWrapper>
  );
}
