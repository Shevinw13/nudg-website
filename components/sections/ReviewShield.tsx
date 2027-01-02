import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

// How the removal side works. The hero sells the outcome; this section
// explains why Nudgli's call on a review can be trusted.
const SCORE_FEATURES = [
  {
    icon: "shield",
    title: "Built around Google's review policies",
    description: "Our own scoring engine checks each negative review against the rules Google enforces: fake engagement, spam, conflicts of interest, harassment, off-topic, impersonation and misinformation.",
  },
  {
    icon: "alert-circle",
    title: "A confidence score on every review",
    description: "You see a 0–100 Review Score, the rule it breaks and the exact words that break it. We only recommend reporting when a review clears our bar.",
  },
  {
    icon: "star",
    title: "Tuned to say no",
    description: "A harsh review from a real customer isn't against the rules. The Review Score is tuned to skip those, so you only spend time on reviews worth reporting.",
  },
  {
    icon: "check",
    title: "Tracked to the end",
    description: "After you submit, we watch for Google's decision, tell you when a review comes down, and show you when an appeal is possible.",
  },
];

export function ReviewShield() {
  return (
    <SectionWrapper id="review-shield" background="navy">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
            <Icon name="shield" size={16} className="text-teal" ariaHidden />
            <span className="text-sm font-medium text-white">Review Shield · Protection</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Review Shield: get bad reviews taken down.
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Google only removes reviews that break its rules. Knowing which ones do, and exactly how to report them, is the hard part. The Nudgli Review Score does it for you.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <AnimateOnScroll animation="slide-up" delay={100}>
          <div className="flex flex-col items-center">
            <PhoneMockup
              imageSrc="/images/app2/flagged-review.png"
              imageAlt="A flagged review in Nudgli: Never used this company. Category fake engagement, 95% confidence, with the reason, the evidence, Google's policy and a Report to Google button."
              className="w-[280px] md:w-[320px]"
            />
            <p className="mt-3 text-xs text-gray-400">Example business and review.</p>
          </div>
        </AnimateOnScroll>

        <div className="space-y-6">
          {SCORE_FEATURES.map((feature, index) => (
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
          <p className="text-xs text-gray-400 pt-2">Google makes the final decision on every report.</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
