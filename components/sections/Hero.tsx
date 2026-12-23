import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const HERO_STEPS = [
  {
    title: "Ask every customer with one text",
    description:
      "Send a text in about 10 seconds. Customers rate you 1 to 5, and you can send your Google review link to any customer you choose.",
  },
  {
    title: "Know how every customer felt",
    description:
      "Every answer lands in your inbox the same day, so you can call anyone who isn't happy while you can still fix it.",
  },
  {
    title: "A customer CRM that builds itself",
    description:
      "Every customer you text is saved with their name, phone, address, job and rating. See who's waiting on a call and who's ready to ask again.",
  },
  {
    title: "Protect your Google page",
    description:
      "Review Shield flags reviews that look fake or unfair and walks you through reporting them. For a real bad review, it writes a polite reply.",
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
              Your best customers want to help.{" "}
              <span className="text-teal">They just need a nudge.</span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-slide-up" delay={100}>
            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Get more Google reviews, understand every customer experience, build your customer database, and protect your online reputation, all from one simple app.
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
        <div className="mt-12 lg:mt-0 flex justify-center lg:flex-1">
          <AnimateOnScroll animation="slide-up" delay={200}>
            <div className="hover:scale-[1.02] transition-transform duration-300">
              <PhoneMockup
                imageSrc="/images/mockups/websitePic.png"
                imageAlt="Nudgli app dashboard showing review stats, response rate, and recent activity"
                className="w-[320px] md:w-[380px] lg:w-[400px]"
                priority={true}
              />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </SectionWrapper>
  );
}
