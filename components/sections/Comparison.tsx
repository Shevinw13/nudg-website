import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

// One row per job. Left: what the owner does alone. Right: what Nudgli does.
const ROWS = [
  {
    job: "Spot the reviews Google will remove",
    alone: "Read Google's policy pages and guess",
    nudgli: "Every negative review gets a Review Score",
  },
  {
    job: "File the report",
    alone: "Hunt through Google's menus and pick a reason",
    nudgli: "Report built for you. One tap to submit",
  },
  {
    job: "Follow up",
    alone: "Check back by hand, or forget",
    nudgli: "Tracked until Google decides, with appeal timing",
  },
  {
    job: "Get new 5-star reviews",
    alone: "Ask in person and hope they remember",
    nudgli: "Text your link, share it or show a QR code",
  },
  {
    job: "Reply to every review",
    alone: "Write each one from scratch",
    nudgli: "A personal reply drafted for every review",
  },
  {
    job: "Cost",
    alone: "Removal services charge $99–$800 per review*",
    nudgli: "$4.99 a month, first check free",
  },
];

function Check() {
  return (
    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-teal flex items-center justify-center mt-0.5" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
    </span>
  );
}
function Cross() {
  return (
    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
    </span>
  );
}

export function Comparison() {
  return (
    <SectionWrapper id="comparison" background="gray">
      <AnimateOnScroll animation="fade-slide-up">
        <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-4">
          The Nudgli way vs. doing it yourself
        </h2>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
          Same goal: fewer bad reviews, more good ones, higher on Google. One way takes hours. The other takes a tap.
        </p>
      </AnimateOnScroll>

      <AnimateOnScroll animation="fade-slide-up" delay={100}>
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden border-2 border-navy bg-white shadow-[6px_6px_0_0_#0B1D3A]">
          {/* Header row (desktop) */}
          <div className="hidden md:grid grid-cols-[1.1fr_1fr_1fr] bg-navy text-white text-sm font-bold">
            <div className="px-6 py-4">The job</div>
            <div className="px-6 py-4 text-gray-300">On your own</div>
            <div className="px-6 py-4 bg-teal">With Nudgli</div>
          </div>
          {ROWS.map((row, i) => (
            <div key={row.job} className={`grid grid-cols-1 md:grid-cols-[1.1fr_1fr_1fr] ${i > 0 ? "border-t border-gray-200" : ""}`}>
              <div className="px-6 pt-5 md:py-5 font-bold text-navy">{row.job}</div>
              <div className="px-6 py-2 md:py-5 flex gap-3 text-sm text-gray-500">
                <Cross />
                <span>{row.alone}</span>
              </div>
              <div className="px-6 pb-5 pt-2 md:py-5 flex gap-3 text-sm font-semibold text-navy bg-mint/60">
                <Check />
                <span>{row.nudgli}</span>
              </div>
            </div>
          ))}
        </div>
      </AnimateOnScroll>

      <p className="text-center text-xs text-gray-500 mt-8 max-w-2xl mx-auto">
        *Published per-review prices from a December 2026 survey of 36 removal companies (
        <a href="https://seoshut.com/blog/remove-google-reviews/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">SEO Shut</a>
        ).
      </p>
    </SectionWrapper>
  );
}
