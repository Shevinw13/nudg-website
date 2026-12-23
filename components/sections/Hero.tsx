import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AppStoreBadge } from "@/components/ui/AppStoreBadge";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function Hero() {
  return (
    <SectionWrapper id="hero" background="white">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
        {/* Text content — left column on desktop */}
        <div className="flex-1 text-center lg:text-left">
          <AnimateOnScroll animation="fade-slide-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy leading-[1.1] tracking-tight">
              Your best customers want to help.{" "}
              <span className="text-teal">They just need a nudge.</span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-slide-up" delay={100}>
            <p className="mt-6 text-lg text-gray-500 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Nudgli asks every customer for a Google review with one text after the job. You see how each one felt the same day, keep them all in a CRM that builds itself, and get help reporting fake or unfair reviews.
            </p>
          </AnimateOnScroll>

          {/* App Store CTA */}
          <AnimateOnScroll animation="fade-slide-up" delay={300}>
            <div className="mt-10 flex flex-col items-center gap-2">
              <AppStoreBadge />
              <p className="text-sm text-gray-500">Available for iPhone in the US</p>
            </div>
          </AnimateOnScroll>
        </div>

        {/* Phone mockup — right column on desktop */}
        <div className="mt-12 lg:mt-0 flex justify-center lg:flex-1">
          <AnimateOnScroll animation="slide-up" delay={200}>
            <div className="hover:scale-[1.02] transition-transform duration-300">
              <PhoneMockup
                imageSrc="/images/mockups/websitePic.png"
                imageAlt="Nudgli app dashboard showing review stats, response rate, and recent activity"
                className="w-[320px] md:w-[380px] lg:w-[400px]"
                priority={true}
              />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </SectionWrapper>
  );
}
