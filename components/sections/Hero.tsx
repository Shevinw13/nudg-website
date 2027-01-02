import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { APP_STORE_URL } from "@/lib/constants";

const HERO_STEPS = [
  {
    title: "Spot reviews that break Google's rules",
    description:
      "Nudgli checks every new review for fake engagement, spam, conflicts of interest, harassment and other things Google doesn't allow, and tells you why.",
  },
  {
    title: "Report them the right way",
    description:
      "Step-by-step help through Google's own reporting tool. Nudgli keeps track of every report and tells you what Google decides.",
  },
  {
    title: "Reply to every review",
    description:
      "A personal reply written for each review, good or bad. Edit it, then post it to Google in one tap.",
  },
  {
    title: "Get more reviews",
    description:
      "Text your review link from your own phone, share it, or show a QR code at the counter.",
  },
];

export function Hero() {
  return (
    <SectionWrapper id="hero" background="white">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
        {/* Text content — left column on desktop */}
        <div className="flex-1 text-center lg:text-left">
          <AnimateOnScroll animation="fade-slide-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy leading-[1.1] tracking-tight">
              Bad Google review?{" "}
              <span className="text-teal">See if you can get it removed.</span>
            </h1>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-slide-up" delay={100}>
            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Nudgli finds the reviews on your Google page that may break Google&apos;s rules and walks you through reporting them. For everything else, it helps you reply and bring in more good reviews.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-xl bg-teal text-white text-base font-bold shadow-[3px_3px_0_0_#0B1D3A] border-[2.5px] border-navy hover:-translate-y-0.5 transition-transform"
              >
                Check my reviews free
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-xl bg-white text-navy text-base font-bold border-[2.5px] border-navy hover:-translate-y-0.5 transition-transform"
              >
                See how it works
              </a>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Your first check is free. Then $4.99/month after a 7-day free trial. iPhone, US.
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Google makes the final decision on every report. Nudgli can&apos;t guarantee a removal.
            </p>
            <ol className="mt-8 max-w-xl text-left mx-auto lg:mx-0 divide-y divide-gray-200 border-t border-gray-200">
              {HERO_STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4 py-4">
                  <span className="flex-shrink-0 w-9 text-2xl font-bold text-teal leading-none pt-0.5" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-wide text-navy">{step.title}</h2>
                    <p className="text-[15px] text-gray-600 leading-relaxed mt-1">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </AnimateOnScroll>
        </div>

        {/* Phone mockup — right column on desktop */}
        <div className="mt-12 lg:mt-0 flex flex-col items-center lg:flex-1">
          <AnimateOnScroll animation="slide-up" delay={200}>
            <div className="hover:scale-[1.02] transition-transform duration-300">
              <PhoneMockup
                imageSrc="/images/app2/home.png"
                imageAlt="Nudgli home screen: 2 reviews may break Google's rules, with a 4.6 star rating from 87 reviews. Dana's review is flagged as fake engagement at 95% confidence and Kyle's for harassment, each recommended for reporting."
                className="w-[320px] md:w-[380px] lg:w-[400px]"
                priority={true}
              />
            </div>
          </AnimateOnScroll>
          <p className="mt-4 text-xs text-gray-400">Example business and reviews.</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
