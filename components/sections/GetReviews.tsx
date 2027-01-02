import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const WAYS = [
  { icon: "phone", title: "Text it from your own phone", description: "Type a number, tap send. The text comes from you, with your Google review link inside." },
  { icon: "qr", title: "Show your QR code", description: "Customer at the counter or the door? They scan and leave a review on the spot." },
  { icon: "star-link", title: "Share your link anywhere", description: "Invoices, email signatures, WhatsApp, Facebook. One tap to copy or share." },
  { icon: "trending-up", title: "Watch your count grow", description: "See how many customers you asked, how many new reviews came in and where your rating is heading." },
];

export function GetReviews() {
  return (
    <SectionWrapper id="get-reviews" background="white">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-teal uppercase tracking-wide">Review Boost · Review generation</p>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            Review Boost: more 5-star reviews, higher on Google Maps.
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Removing bad reviews stops the bleeding. New good reviews push you past the competition. Google says it plainly:
          </p>
          <blockquote className="mt-4 text-lg md:text-xl font-semibold text-navy">
            &ldquo;More reviews and positive ratings can help your business&apos;s local ranking.&rdquo;
            <cite className="block mt-1 text-sm font-normal not-italic text-gray-400">
              <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Google Business Profile Help</a>
            </cite>
          </blockquote>
        </div>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
        <AnimateOnScroll animation="slide-up">
          <div className="flex flex-col items-center">
            <PhoneMockup
              imageSrc="/images/app2/get-reviews.png"
              imageAlt="Nudgli Get more reviews screen with a message containing the business's Google review link, a Text review link button that sends from the owner's phone, and options to share the link, show a QR code or copy the link."
              className="w-[280px] md:w-[320px]"
            />
            <p className="mt-3 text-xs text-gray-400">Example business.</p>
          </div>
        </AnimateOnScroll>
        <div className="space-y-6">
          {WAYS.map((way, index) => (
            <AnimateOnScroll key={way.title} animation="fade-slide-up" delay={index * 100}>
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-mint flex items-center justify-center flex-shrink-0">
                  <Icon name={way.icon} size={22} className="text-teal" ariaHidden />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy mb-1">{way.title}</h3>
                  <p className="text-[15px] text-gray-500 leading-relaxed">{way.description}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
          <p className="text-xs text-gray-400 pt-2">
            Ask every customer the same way. Google doesn&apos;t allow asking only happy customers or offering anything in return.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
