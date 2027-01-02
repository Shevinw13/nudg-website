import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const FAQS = [
  {
    q: "Can Nudgli get a bad Google review removed?",
    a: "That's what Review Shield is for. Google removes reviews that break its rules, and Google makes the final call. Nudgli finds the bad reviews that qualify, builds the report for you and tracks it until Google decides. No one can guarantee a removal, and you should be wary of anyone who does.",
  },
  {
    q: "How does the Nudgli Review Score work?",
    a: "It's Nudgli's own scoring engine, built around Google's review policies. It combines our rule checks with AI analysis to grade each negative review from 0 to 100 and show the rule it breaks and the exact words. We only recommend reporting the reviews that clear our bar.",
  },
  {
    q: "Why not just report reviews myself?",
    a: "You can report any review to Google. The hard part is knowing which ones Google will actually remove, choosing the right reason, and keeping track of what happens. Nudgli does all three, so you only spend time on reviews worth reporting.",
  },
  {
    q: "Will removing bad reviews help me rank higher?",
    a: "It helps your rating, and Google says more reviews and positive ratings can help your local ranking. Nudgli works both sides: Review Shield helps remove bad reviews that break the rules, and Review Boost brings in new good ones.",
  },
  {
    q: "What kinds of reviews can be reported?",
    a: "Reviews that break Google's rules: fake engagement (like someone who was never a customer), spam and ads, conflicts of interest such as a competitor or ex-employee, harassment and hate speech, off-topic rants, impersonation and misinformation. A harsh review from a real customer usually stays up. For those, Nudgli helps you write a calm, professional reply.",
  },
  {
    q: "How long does Google take to decide?",
    a: "It varies, from a few days to a few weeks. Nudgli keeps track of each report, tells you if the review comes down, and shows you when you can appeal if Google keeps it.",
  },
  {
    q: "How do the AI replies work?",
    a: "Nudgli reads the review and writes a reply to what that customer actually said. It checks your recent replies so each one sounds different. You can edit every word, and nothing posts until you tap.",
  },
  {
    q: "How do I connect my Google Business Profile?",
    a: "Download the app and sign in with the Google account that manages your Business Profile. If someone else manages your listing, ask them to add you as a manager in Google first.",
  },
  {
    q: "What does Nudgli do with my Google access?",
    a: "It reads your reviews and posts the replies you approve. You can remove access anytime in your Google account, and deleting your Nudgli account removes it for you.",
  },
  {
    q: "Does Nudgli text my customers?",
    a: "No. Get reviews opens a text from your own phone, or gives you a link and a QR code to share. Ask every customer the same way. Google doesn't allow asking only happy customers.",
  },
  {
    q: "How much does it cost?",
    a: "Your first review check is free. After that it's $4.99 a month or $39.99 a year, with a 7-day free trial through the App Store. Cancel anytime in your Apple ID settings.",
  },
  {
    q: "Is Nudgli part of Google?",
    a: "No. Nudgli is an independent app and isn't affiliated with or endorsed by Google. It uses Google's official Business Profile tools with your permission.",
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
