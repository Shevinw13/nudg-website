import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PricingCard } from "@/components/ui/PricingCard";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { PRICING_TIERS } from "@/lib/constants";

const PRICE_COMPARISON = [
  { name: "Nudgli", price: "$19.99", highlight: true },
  { name: "BrightLocal", price: "$39+", highlight: false },
  { name: "NiceJob", price: "$95+", highlight: false },
  { name: "GatherUp", price: "$99+", highlight: false },
  { name: "Podium", price: "$399+", highlight: false },
];

export function Pricing() {
  return (
    <SectionWrapper id="pricing" background="white">
      <div className="text-center mb-12">
        <AnimateOnScroll animation="fade-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600">
            Start free for 7 days. Upgrade as you grow.
          </p>
        </AnimateOnScroll>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
        {/* On mobile, Growth (highlighted) renders first via order classes */}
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
        <div className="max-w-5xl mx-auto mt-12 rounded-2xl bg-mint p-6 md:p-8">
          <p className="text-center text-lg font-bold text-navy mb-6">
            Review tools don&apos;t have to cost hundreds a month.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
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
                <p className={`text-xs ${item.highlight ? "text-white/80" : "text-gray-400"}`}>per month</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-5">
            Lowest published starting price for one location, from each company&apos;s pricing page as of November 2026. Prices may change and features differ.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="text-center text-sm text-gray-500 mt-10 space-y-1">
        <p>Every paid plan has a 7-day free trial. Review Shield is included with Growth and Pro. Texting starts after your first payment, once carriers verify your business (usually 2–5 business days).</p>
        <p>Hit your monthly limit? You can upgrade anytime. Your limit resets each billing month.</p>
        <p>Cancel anytime. Subscriptions are managed through the Apple App Store.</p>
      </div>
    </SectionWrapper>
  );
}
