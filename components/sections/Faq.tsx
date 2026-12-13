import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const FAQS = [
  {
    q: "Do my customers need an app?",
    a: "No. Your customer gets a normal text message and replies with a number from 1 to 5. There's nothing to download and no link to open.",
  },
  {
    q: "Whose number do the texts come from?",
    a: "Your own local business number. Nudgli registers a dedicated number for your business with the carriers, and texts are sent in your business's name. If a customer texts back, the message lands in your Nudgli inbox and you get a notification.",
  },
  {
    q: "How long until I can start texting?",
    a: "Usually 2–5 business days after your first payment. Carriers require every business that texts customers to be verified. You fill in your business details once, and we handle the registration and let you know the moment your number is ready.",
  },
  {
    q: "What's included in the free trial?",
    a: "Every plan starts with a 7-day free trial to explore the app and Review Shield: see your Google rating, check your reviews and get reply suggestions. Texting starts with your first payment, once your number is registered.",
  },
  {
    q: "Can Nudgli remove bad reviews?",
    a: "Only Google can remove a review, and only when it breaks Google's rules, such as off-topic, abusive or conflict-of-interest reviews. Review Shield flags reviews that may qualify and walks you through reporting them to Google. For honest negative reviews, it helps you write a professional reply.",
  },
  {
    q: "Who am I allowed to text?",
    a: "Only customers you've actually served, who expect to hear from you, such as after a completed job or appointment. Every text includes a way to opt out, and anyone who replies STOP won't be texted again.",
  },
  {
    q: "Can I bring in the customers I already have?",
    a: "Yes. In the Customers tab, tap Import and pick people from your phone's contacts, or choose a spreadsheet (Excel or CSV) from your job software. Importing doesn't send any texts. You ask each customer for a review when you're ready.",
  },
];

export function Faq() {
  return (
    <SectionWrapper id="faq" background="mint">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            Frequently Asked Questions
          </h2>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll animation="fade-slide-up" delay={150}>
        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl bg-white ring-1 ring-black/5 shadow-sm px-6 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-mint text-teal text-xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-gray-500 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </AnimateOnScroll>

      <script
        type="application/ld+json"
        // FAQ structured data so Google can show these answers in search results.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </SectionWrapper>
  );
}
