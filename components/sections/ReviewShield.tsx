import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const SHIELD_FEATURES = [
  {
    icon: "shield",
    title: "Checks Every Day",
    description: "Checks your Google page throughout the day, so you don't have to keep looking.",
  },
  {
    icon: "alert-circle",
    title: "Spots Rule-Breaking Reviews",
    description: "Shows which Google rule a review may break, like spam, fake reviews or harassment, and why.",
  },
  {
    icon: "star",
    title: "Help Reporting It",
    description: "Step-by-step help to report the review to Google, including what to flag and why it may qualify for removal.",
  },
  {
    icon: "reply",
    title: "Reply Drafts",
    description: "For fair negative reviews, get a polite, professional reply ready to copy and paste.",
  },
];

export function ReviewShield() {
  return (
    <SectionWrapper id="review-shield" background="navy">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
            <Icon name="shield" size={16} className="text-teal" ariaHidden />
            <span className="text-sm font-medium text-white">7-day free trial · Included with Growth &amp; Pro</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Bad reviews don&apos;t have to stick.
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Review Shield checks your Google reviews every day. When one breaks Google&apos;s rules, it shows you why and walks you through reporting it.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Phone mockup */}
        <AnimateOnScroll animation="slide-up" delay={100}>
          <div className="flex justify-center">
            <PhoneMockup
              imageSrc="/images/mockups/app-review-shield.png"
              imageAlt="Nudgli Review Shield tab showing 20 reviews analyzed, 4 potential violations detected including fake engagement and spam with confidence scores"
              className="w-[280px] md:w-[320px]"
            />
          </div>
        </AnimateOnScroll>

        {/* Right: Features */}
        <div className="space-y-6">
          {SHIELD_FEATURES.map((feature, index) => (
            <AnimateOnScroll key={feature.title} animation="fade-slide-up" delay={index * 100}>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal/20 flex items-center justify-center flex-shrink-0">
                  <Icon name={feature.icon} size={20} className="text-teal" ariaHidden />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
