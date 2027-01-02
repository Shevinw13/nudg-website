import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { INDUSTRIES } from "@/lib/constants";

const STATS = [
  {
    number: "68%",
    text: "will only use a business rated 4 stars or higher, up from 55% a year earlier",
    source: "BrightLocal Local Consumer Review Survey, 2026",
    href: "https://www.brightlocal.com/research/local-consumer-review-survey/",
  },
  {
    number: "89%",
    text: "expect business owners to respond to reviews, and 50% are put off by generic, templated replies",
    source: "BrightLocal Local Consumer Review Survey, 2026",
    href: "https://www.brightlocal.com/research/local-consumer-review-survey/",
  },
  {
    number: "240M+",
    text: "policy-violating reviews blocked or removed by Google in 2024. Google does take down reviews that break its rules.",
    source: "Google, April 2025",
    href: "https://blog.google/products/maps/google-business-profiles-ai-fake-reviews/",
  },
];
export function SocialProof() {
  return (
    <SectionWrapper id="social-proof" background="white">
      {/* Research-backed stats */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-4">
            Your Google rating wins or loses the call.
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">
            97% of people read reviews before choosing a local business. Here&apos;s what they look for.
          </p>
          <div className="rounded-3xl bg-navy text-white px-6 py-10 md:px-10 md:py-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-white/15">
            {STATS.map((stat) => (
              <div key={stat.number} className="text-center md:px-8">
                <p className="text-5xl md:text-6xl font-bold text-teal mb-3 tracking-tight">{stat.number}</p>
                <p className="text-base md:text-lg font-medium leading-snug">{stat.text}</p>
                <p className="text-xs text-gray-300 mt-3 leading-relaxed">Source: <a href={stat.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teal">{stat.source}</a></p>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>

      {/* Industries */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-2">
            Built for businesses that run on reputation.
          </h2>
          <p className="text-gray-500 mb-10 text-sm">If your next customer checks Google before they call, book or walk in, Nudgli is for you.</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-8">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.name}
                className="flex flex-col items-center gap-2 text-center w-28"
              >
                <div className="w-14 h-14 rounded-xl bg-mint flex items-center justify-center">
                  <Icon
                    name={industry.icon}
                    size={28}
                    className="text-teal"
                    ariaHidden
                  />
                </div>
                <span className="text-sm font-medium text-navy">
                  {industry.name}
                </span>
                {industry.detail && (
                  <span className="text-xs text-gray-500 -mt-1 max-w-[12rem]">
                    {industry.detail}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
