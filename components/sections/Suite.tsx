import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { APP_STORE_URL } from "@/lib/constants";

// The four tools in the app today, each sold on its outcome.
const PRODUCTS = [
  {
    name: "Review Shield",
    category: "Protection",
    icon: "shield",
    outcome: "Get bad reviews taken down",
    result: "Fewer 1-stars dragging your rating down.",
    points: ["A Review Score on every negative review", "The removal report built for you", "Tracked until Google decides"],
    href: "#review-shield",
    lead: true,
  },
  {
    name: "Review Boost",
    category: "Review generation",
    icon: "star-link",
    outcome: "Get more 5-star reviews",
    result: "More recent reviews, higher on Google Maps.",
    points: ["Text your link from your own phone", "QR code for the counter or the door", "Share anywhere in one tap"],
    href: "#get-reviews",
  },
  {
    name: "Review Reply",
    category: "AI responses",
    icon: "reply",
    outcome: "Reply to every review in seconds",
    result: "Every future customer sees a business that cares.",
    points: ["Written for what each customer said", "Never a copy-paste template", "Edit, then post to Google in one tap"],
    href: "#replies",
  },
  {
    name: "Review Pulse",
    category: "Reputation analytics",
    icon: "trending-up",
    outcome: "Watch your stars climb",
    result: "Know exactly where you stand, every week.",
    points: ["90-day rating trend", "New reviews and customers asked", "Removals and replies tracked"],
    href: "#replies",
  },
];

export function Suite() {
  return (
    <SectionWrapper id="products" background="white">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            Four tools. One app. More stars than your competition.
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            All four are in the app today and included in one plan. No add-ons.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {PRODUCTS.map((p, i) => (
          <AnimateOnScroll key={p.name} animation="fade-slide-up" delay={i * 80} className="h-full">
            <a
              href={p.href}
              className={`group relative h-full flex flex-col rounded-2xl p-6 border-[2.5px] border-navy transition-transform hover:-translate-y-1 ${
                p.lead ? "bg-navy text-white shadow-[6px_6px_0_0_#0CBFA6]" : "bg-white text-navy shadow-[6px_6px_0_0_#0B1D3A]"
              }`}
            >
              {p.lead && (
                <span className="absolute -top-3 left-6 bg-amber-300 border-2 border-navy rounded-md px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-navy">
                  Start here
                </span>
              )}
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${p.lead ? "bg-teal/20" : "bg-mint"}`}>
                  <Icon name={p.icon} size={22} className="text-teal" ariaHidden />
                </div>
                <div>
                  <p className="text-lg font-black leading-tight">{p.name}</p>
                  <p className={`text-xs ${p.lead ? "text-gray-300" : "text-gray-500"}`}>{p.category}</p>
                </div>
              </div>
              <p className="mt-5 text-xl font-bold leading-snug">{p.outcome}</p>
              <p className={`mt-1 text-sm ${p.lead ? "text-teal" : "text-teal"} font-semibold`}>{p.result}</p>
              <ul className={`mt-4 space-y-2 text-sm flex-1 ${p.lead ? "text-gray-200" : "text-gray-600"}`}>
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-teal font-bold" aria-hidden="true">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <span className={`mt-5 text-sm font-bold ${p.lead ? "text-white" : "text-navy"} group-hover:text-teal`}>
                See how it works &rarr;
              </span>
            </a>
          </AnimateOnScroll>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-xl bg-teal text-white text-base font-bold shadow-[3px_3px_0_0_#0B1D3A] border-[2.5px] border-navy hover:-translate-y-0.5 transition-transform"
        >
          Get all four for $4.99/month
        </a>
        <p className="mt-2 text-sm text-gray-500">First check free. 7-day free trial.</p>
      </div>
    </SectionWrapper>
  );
}
