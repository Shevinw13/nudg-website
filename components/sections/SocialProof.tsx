import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { INDUSTRIES } from "@/lib/constants";

const STATS = [
  {
    number: "97%",
    text: "of people read reviews before choosing a local business",
    source: "Source: BrightLocal Local Consumer Review Survey, 2026",
  },
  {
    number: "47%",
    text: "won't even consider a business with fewer than 20 reviews",
    source: "Source: BrightLocal Local Consumer Review Survey, 2026",
  },
  {
    number: "Up to 9%",
    text: "more sales for every extra star on your rating",
    source: "Source: Harvard Business School study of Yelp ratings and restaurant revenue (Luca, 2011)",
  },
];
export function SocialProof() {
  return (
    <SectionWrapper id="social-proof" background="white">
      {/* Research-backed stats */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-4">
            Why reviews matter
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">
            Most people check reviews before they call. The numbers show how much it matters.
          </p>
          <div className="rounded-3xl bg-navy text-white px-6 py-10 md:px-10 md:py-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-white/15">
            {STATS.map((stat) => (
              <div key={stat.number} className="text-center md:px-8">
                <p className="text-5xl md:text-6xl font-bold text-teal mb-3 tracking-tight">{stat.number}</p>
                <p className="text-base md:text-lg font-medium leading-snug">{stat.text}</p>
                <p className="text-xs text-gray-300 mt-3 leading-relaxed">{stat.source}</p>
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
          <p className="text-gray-500 mb-10 text-sm">Especially service pros, but any business that depends on reviews.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-8">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.name}
                className="flex flex-col items-center gap-2 text-center w-32"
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
