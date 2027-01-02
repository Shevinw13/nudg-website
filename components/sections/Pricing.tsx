import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PricingCard } from "@/components/ui/PricingCard";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { PRICING_TIERS } from "@/lib/constants";

// Categories, not named competitors: removal services and reputation suites
// are what a visitor with a bad review is comparing us against.
const PRICE_COMPARISON = [
  { name: "Nudgli", price: "$4.99", unit: "per month", highlight: true },
  { name: "Review software", price: "$75–$399", unit: "per month", highlight: false },
  { name: "Removal services", price: "$99–$800", unit: "per review", highlight: false },
];

export function Pricing() {
  return (
    <SectionWrapper id="pricing" background="white">
      <div className="text-center mb-12">
        <AnimateOnScroll animation="fade-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            All four tools. One price.
          </h2>
          <p className="text-lg text-gray-600">
            Your first check is free. Then try everything free for 7 days.
          </p>
        </AnimateOnScroll>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-3xl mx-auto">
        {/* On mobile, Yearly (highlighted) renders first via order classes */}
        {PRICING_TIERS.map((tier, index) => (
          <AnimateOnScroll
            key={tier.id}
            animation="fade-slide-up"
            delay={index * 100}
            className={`h-full ${tier.highlighted ? "order-first md:order-none" : ""}`}
          >
            <PricingCard
              tier={tier.name}
              price={tier.price}
              smsQuota={tier.smsQuota}
              description={tier.description}
              highlighted={tier.highlighted}
              badge={tier.badge}
              features={tier.features}
            />
          </AnimateOnScroll>
        ))}
      </div>

      {/* Price comparison strip */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="max-w-4xl mx-auto mt-12 rounded-2xl bg-mint p-6 md:p-8">
          <p className="text-center text-lg font-bold text-navy mb-6">
            Less than one removal service charges for a single review.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PRICE_COMPARISON.map((item) => (
              <div
                key={item.name}
                className={`rounded-xl p-4 text-center ${
                  item.highlight ? "bg-teal text-white shadow-md" : "bg-white text-navy"
                }`}
              >
                <p className={`text-sm font-medium ${item.highlight ? "text-white/90" : "text-gray-500"}`}>
                  {item.name}
                </p>
                <p className="text-2xl font-bold mt-1">{item.price}</p>
                <p className={`text-xs ${item.highlight ? "text-white/80" : "text-gray-400"}`}>{item.unit}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-5">
            Review software: published starting prices for one location, from about $75 to $399 a month (
            <a href="https://www.feedback-guru.com/pricing-guides/review-management-software-pricing" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Feedback Guru, 2026</a>
            ). Removal services: published per-review prices (
            <a href="https://seoshut.com/blog/remove-google-reviews/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">SEO Shut, Dec 2026</a>
            ). Prices change and features differ.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="text-center text-sm text-gray-500 mt-10 space-y-1 max-w-2xl mx-auto">
        <p>The free trial starts when you subscribe in the App Store and renews at $4.99/month or $39.99/year unless you cancel at least 24 hours before it ends.</p>
        <p>Cancel anytime in your Apple ID settings. Subscriptions are managed by Apple.</p>
      </div>
    </SectionWrapper>
  );
}
