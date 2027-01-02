import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const REPLY_POINTS = [
  { title: "Written for that review", description: "The reply answers what the customer actually said, like the late tech or the Sunday water heater." },
  { title: "Never a copy-paste", description: "Nudgli checks your recent replies so each one sounds different. Half of customers are put off by templated replies." },
  { title: "You stay in control", description: "Edit any word. Nothing posts until you tap, and it posts to Google as your business." },
];

const MORE = [
  {
    id: "trends",
    icon: "trending-up",
    title: "Know where your reputation stands",
    description: "Your Google rating over the last 90 days, new reviews each week, how many customers you asked, and which reports Google acted on.",
    image: "/images/app2/trends.png",
    alt: "Nudgli Trends screen: 4.6 star Google rating, 87 reviews, 6 new this month, a rating trend up 0.3 over 90 days, new reviews per week, and 30 customers asked in the last 30 days.",
  },
  {
    id: "get-reviews",
    icon: "qr",
    title: "Get more reviews, from your own phone",
    description: "Text your review link from your own number, share it anywhere, or show a QR code. Ask every customer the same way, as Google requires.",
    image: "/images/app2/get-reviews.png",
    alt: "Nudgli Get more reviews screen with a message containing the business's Google review link, a Text review link button that sends from the owner's phone, and options to share the link, show a QR code or copy the link.",
  },
];

export function Replies() {
  return (
    <SectionWrapper id="replies" background="white">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            Great service deserves a great reply.
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            89% of people expect owners to reply to reviews. Nudgli drafts a personal reply for every one, good or bad, so it takes seconds instead of a night at the kitchen table.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.1fr] gap-10 items-center max-w-6xl mx-auto">
        <AnimateOnScroll animation="slide-up" className="flex flex-col items-center">
          <PhoneMockup
            imageSrc="/images/app2/reply-negative.png"
            imageAlt="A 2-star review about a technician arriving two hours late, with Nudgli's drafted reply: Hi Tom, sorry you had to wait two hours and didn't hear from us about the delay. That's on us. Please call us so we can make this right."
            className="w-[250px] md:w-[270px]"
          />
          <p className="mt-3 text-sm font-semibold text-navy">A fair complaint</p>
        </AnimateOnScroll>
        <AnimateOnScroll animation="slide-up" delay={100} className="flex flex-col items-center">
          <PhoneMockup
            imageSrc="/images/app2/reply-positive.png"
            imageAlt="A 5-star review about a Sunday water heater replacement, with Nudgli's drafted reply thanking Priya and mentioning Marcus walking her through the options."
            className="w-[250px] md:w-[270px]"
          />
          <p className="mt-3 text-sm font-semibold text-navy">A happy customer</p>
        </AnimateOnScroll>
        <div className="space-y-6">
          {REPLY_POINTS.map((point, index) => (
            <AnimateOnScroll key={point.title} animation="fade-slide-up" delay={index * 100}>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-mint flex items-center justify-center flex-shrink-0">
                  <Icon name="reply" size={20} className="text-teal" ariaHidden />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-navy mb-1">{point.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{point.description}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
          <p className="text-xs text-gray-400">
            Stat: <a href="https://www.brightlocal.com/research/local-consumer-review-survey/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">BrightLocal, 2026</a>. Example business and reviews.
          </p>
        </div>
      </div>

      <div id="trends" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-20">
        {MORE.map((item, index) => (
          <AnimateOnScroll key={item.id} animation="fade-slide-up" delay={index * 100} className="h-full">
            <div className="h-full rounded-3xl bg-mint/60 ring-1 ring-teal/10 p-8 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-3">
                <Icon name={item.icon} size={22} className="text-teal" ariaHidden />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-sm">{item.description}</p>
              <PhoneMockup imageSrc={item.image} imageAlt={item.alt} className="w-[230px]" />
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
