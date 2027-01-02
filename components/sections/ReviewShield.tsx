import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const SHIELD_FEATURES = [
  {
    icon: "shield",
    title: "Checks every new review",
    description: "Nudgli watches your Google page and checks each new review as it comes in. You get an alert when one needs you.",
  },
  {
    icon: "alert-circle",
    title: "Spots reviews that may break the rules",
    description: "Fake engagement, spam, conflicts of interest, harassment, off-topic rants, impersonation and misinformation. You see the rule, the reason and the exact words.",
  },
  {
    icon: "star",
    title: "Help reporting it to Google",
    description: "Clear steps through Google's own review tool, including which reason to pick.",
  },
  {
    icon: "check",
    title: "Tracks what Google decides",
    description: "Every report is tracked. If the review comes down, you'll know. If Google keeps it, Nudgli shows you when you can appeal.",
  },
];

export function ReviewShield() {
  return (
    <SectionWrapper id="review-shield" background="navy">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
            <Icon name="shield" size={16} className="text-teal" ariaHidden />
            <span className="text-sm font-medium text-white">Included in every plan · 7-day free trial</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Not every review plays by the rules.
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Fake, spammy and abusive reviews can drag your rating down. Review Shield finds the ones that may break Google&apos;s rules and gives you a clear path to report them.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Phone mockup */}
        <AnimateOnScroll animation="slide-up" delay={100}>
          <div className="flex justify-center">
            <PhoneMockup
              imageSrc="/images/app2/flagged-review.png"
              imageAlt="A flagged review in Nudgli: Never used this company. Category fake engagement, 95% confidence, with the reason, the evidence, Google's policy and a Report to Google button."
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
      <p className="text-center text-sm text-gray-300 mt-12 max-w-2xl mx-auto">
        Google makes the final decision, and most negative reviews are from real customers. Nudgli never promises a removal. For genuine complaints, it helps you reply instead.
      </p>
      <p className="text-center text-xs text-gray-400 mt-2">Example business and reviews.</p>
    </SectionWrapper>
  );
}
