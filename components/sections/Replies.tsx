import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const EXTRAS = [
  {
    id: "replies",
    icon: "reply",
    title: "Review Reply: every review answered",
    description: "For the bad reviews that stay and the good ones that come in. Each reply is written for what that customer said, never a template. Edit it, then post to Google in one tap.",
    image: "/images/app2/reply-negative.png",
    alt: "A 2-star review about a technician arriving two hours late, with Nudgli's drafted reply: Hi Tom, sorry you had to wait two hours and didn't hear from us about the delay. That's on us. Please call us so we can make this right.",
  },
  {
    id: "trends",
    icon: "trending-up",
    title: "Review Pulse: see your climb",
    description: "Your Google rating over 90 days, new reviews each week, customers you asked and the reviews Google took down.",
    image: "/images/app2/trends.png",
    alt: "Nudgli Trends screen: 4.6 star Google rating, 87 reviews, 6 new this month, a rating trend up 0.3 over 90 days, new reviews per week, and 30 customers asked in the last 30 days.",
  },
];

export function Replies() {
  return (
    <SectionWrapper id="replies" background="mint">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-3">Review Reply and Review Pulse</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">Look responsive to every customer who reads your page, and watch your stars climb. Both included.</p>
        </div>
      </AnimateOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {EXTRAS.map((item, index) => (
          <AnimateOnScroll key={item.id} animation="fade-slide-up" delay={index * 100} className="h-full">
            <div className="h-full rounded-3xl bg-white ring-1 ring-teal/10 p-8 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-mint flex items-center justify-center mb-3">
                <Icon name={item.icon} size={22} className="text-teal" ariaHidden />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-sm">{item.description}</p>
              <PhoneMockup imageSrc={item.image} imageAlt={item.alt} className="w-[230px]" />
            </div>
          </AnimateOnScroll>
        ))}
      </div>
      <p className="text-center text-xs text-gray-400 mt-6">Example business and reviews.</p>
    </SectionWrapper>
  );
}
