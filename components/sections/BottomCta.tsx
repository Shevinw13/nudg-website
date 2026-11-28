import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { AppStoreBadge } from "@/components/ui/AppStoreBadge";

const trustIndicators = [
  "Review Shield included with Growth & Pro",
  "7-day free trial on all paid plans",
  "Cancel anytime",
];

export function BottomCta() {
  return (
    <SectionWrapper id="download" background="navy">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="flex flex-col items-center text-center">
          {/* Nudgli logo */}
          <img
            src="/images/applogo.png"
            alt=""
            width={48}
            height={48}
            className="mb-6 rounded-xl"
            aria-hidden="true"
          />

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Get Nudgli on the App Store
          </h2>

          <p className="text-lg text-white/70 mb-8 max-w-lg">
            Download Nudgli and try any plan free for 7 days. Try Review Shield free for 7 days, included with Growth and Pro.
          </p>

          <AppStoreBadge height={56} />
          <p className="text-sm text-white/60 mt-3">Available for iPhone in the US</p>

          {/* Trust indicators */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-8">
            {trustIndicators.map((text) => (
              <div key={text} className="flex items-center gap-2">
                <Icon
                  name="check"
                  size={18}
                  className="text-teal"
                  ariaHidden={true}
                />
                <span className="text-base text-white">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
