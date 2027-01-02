import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const STATS = [
  { number: "97%", text: "of consumers read online reviews before choosing a local business" },
  { number: "68%", text: "will only use a business rated 4 stars or higher" },
  { number: "77%", text: "are less likely to choose a business after reading negative reviews" },
  { number: "240M+", text: "policy-violating reviews were blocked or removed by Google in 2024" },
];
export function SocialProof() {
  return (
    <SectionWrapper id="social-proof" background="white">
      {/* Research-backed stats */}
      <AnimateOnScroll animation="fade-slide-up">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-4">
            Bad reviews cost you calls.
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">
            Every bad review sends customers to the business down the street.
          </p>
          <div className="rounded-3xl bg-navy text-white px-6 py-10 md:px-10 md:py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 lg:divide-x lg:divide-white/15">
              {STATS.map((stat) => (
                <div key={stat.number} className="text-center lg:px-6">
                  <p className="text-5xl md:text-6xl font-bold text-teal mb-3 tracking-tight">{stat.number}</p>
                  <p className="text-base md:text-lg font-medium leading-snug">{stat.text}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-300 mt-8 text-center">
              Sources:{" "}
              <a href="https://www.brightlocal.com/research/local-consumer-review-survey/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teal">BrightLocal Local Consumer Review Survey 2026</a>
              ;{" "}
              <a href="https://blog.google/products/maps/google-business-profiles-ai-fake-reviews/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teal">Google 2024 Trust &amp; Safety reporting</a>.
            </p>
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
