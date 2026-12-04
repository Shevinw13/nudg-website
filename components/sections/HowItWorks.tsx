import type { ReactNode } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Icon } from "@/components/ui/Icon";

// Demo data only. Message text mirrors what the app actually sends.
function Bubble({ from, children }: { from: "business" | "customer"; children: ReactNode }) {
  const isBusiness = from === "business";
  return (
    <div className={`flex ${isBusiness ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3 py-2 text-[11px] leading-snug ${
          isBusiness ? "bg-white text-navy ring-1 ring-black/5 rounded-bl-md" : "bg-teal text-white rounded-br-md"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

const STEPS: { title: string; description: string; visual: ReactNode }[] = [
  {
    title: "Send a text after the job",
    description: "Enter the customer's name and number, then tap send. It takes under 10 seconds.",
    visual: (
      <div className="bg-white rounded-xl ring-1 ring-black/5 p-3 space-y-2">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">New review request</p>
        <div className="rounded-lg bg-gray-50 px-3 py-2">
          <p className="text-[10px] text-gray-400">Customer</p>
          <p className="text-xs font-medium text-navy">Jane Smith</p>
        </div>
        <div className="rounded-lg bg-gray-50 px-3 py-2">
          <p className="text-[10px] text-gray-400">Phone</p>
          <p className="text-xs font-medium text-navy">(555) 123-4567</p>
        </div>
        <div className="rounded-lg bg-teal text-white text-xs font-semibold text-center py-2">Send Request</div>
      </div>
    ),
  },
  {
    title: "They reply with a rating",
    description: "Your customer gets a friendly text from your business and rates you 1 to 5. No app or link needed.",
    visual: (
      <>
        <Bubble from="business">
          Hi Jane, thanks for trusting Mitchell Plumbing with your recent job. How would you rate your experience? Just reply with a number.
        </Bubble>
        <Bubble from="customer">5</Bubble>
        <Bubble from="business">Thanks so much — that really means a lot to us!</Bubble>
      </>
    ),
  },
  {
    title: "Send your Google link",
    description: "You get a push alert with every rating. Send your Google review link with one tap while the job is fresh.",
    visual: (
      <>
        <div className="bg-white/90 rounded-xl ring-1 ring-black/5 shadow-sm p-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold text-navy">Nudgli</p>
            <p className="text-[10px] text-gray-400">now</p>
          </div>
          <p className="text-xs text-navy mt-1">
            Jane rated you <span className="text-amber-400">★★★★★</span>
          </p>
        </div>
        <div className="rounded-lg bg-teal text-white text-xs font-semibold text-center py-2">Send Google Link</div>
        <Bubble from="business">If you&apos;d like to leave us a Google review, it means the world: g.page/r/…</Bubble>
      </>
    ),
  },
  {
    title: "Hear about problems first",
    description: "Low ratings are asked what went wrong. The answer lands in your inbox so you can call and make it right.",
    visual: (
      <>
        <Bubble from="customer">2</Bubble>
        <Bubble from="business">We&apos;re sorry to hear that. Would you mind sharing what went wrong so we can do better?</Bubble>
        <div className="bg-white rounded-xl ring-1 ring-amber-200 p-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold text-amber-600">Needs attention</p>
            <p className="text-xs text-navy">&ldquo;Showed up late&rdquo;</p>
          </div>
          <span className="rounded-full bg-mint text-teal text-[10px] font-semibold px-3 py-1">Call</span>
        </div>
      </>
    ),
  },
];

export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works" background="mint">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-lg mx-auto">
            One tap after each job. Nudgli handles the rest.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((step, i) => (
          <AnimateOnScroll key={step.title} animation="fade-slide-up" delay={i * 100} className="h-full">
            <div className="h-full bg-white rounded-3xl shadow-md ring-1 ring-black/5 p-5 flex flex-col">
              <div className="rounded-2xl bg-gray-50 lg:h-56 p-4 flex flex-col justify-center gap-2 overflow-hidden">
                {step.visual}
              </div>
              <div className="flex items-center gap-3 mt-5">
                <span className="w-8 h-8 shrink-0 rounded-full bg-teal text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-navy leading-tight">{step.title}</h3>
              </div>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>

      <AnimateOnScroll animation="fade-slide-up" delay={200}>
        <div className="max-w-6xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl ring-1 ring-black/5 px-5 py-4 flex items-center gap-4">
            <span className="w-10 h-10 shrink-0 rounded-xl bg-mint flex items-center justify-center">
              <Icon name="users" size={20} className="text-teal" ariaHidden />
            </span>
            <p className="text-sm text-navy">
              <span className="font-semibold">Every customer is saved to your list</span> with their rating, job notes and history.
            </p>
          </div>
          <div className="bg-white rounded-2xl ring-1 ring-black/5 px-5 py-4 flex items-center gap-4">
            <span className="w-10 h-10 shrink-0 rounded-xl bg-mint flex items-center justify-center">
              <Icon name="shield" size={20} className="text-teal" ariaHidden />
            </span>
            <p className="text-sm text-navy">
              <span className="font-semibold">Review Shield watches your Google page</span> and flags reviews that may break Google&apos;s rules.
            </p>
          </div>
        </div>
      </AnimateOnScroll>

      {/* The Nudgli Difference (merged from the former SmsDemo section) */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mt-16 mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-navy">
            The Nudgli Difference
          </h3>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            One text after every job. See how every customer feels in real time — then decide exactly who to send your Google review link to. All with one tap.
          </p>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll animation="fade-slide-up" delay={150}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl border-2 border-teal/30 p-8 lg:p-10 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal to-teal/70" />
            <div className="flex items-center gap-3 mb-6">
              <span className="text-lg">⭐⭐⭐⭐⭐</span>
              <span className="bg-mint text-teal rounded-full px-3 py-1 text-sm font-semibold">Real-Time Ratings</span>
            </div>
            <h4 className="text-xl font-bold text-navy mb-3">→ See Every Rating. You Choose Who Gets Your Google Link.</h4>
            <p className="text-navy/60 text-sm leading-relaxed">
              Every rating shows up in your dashboard instantly. See who loved the job, then send your Google review link to any customer with one tap — right when the experience is freshest. You&apos;re in control of who you ask, and when.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-amber-200 p-8 lg:p-10 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 to-amber-500" />
            <div className="flex items-center gap-3 mb-6">
              <span className="text-lg">💬</span>
              <span className="bg-amber-50 text-amber-700 rounded-full px-3 py-1 text-sm font-semibold">Private Feedback</span>
            </div>
            <h4 className="text-xl font-bold text-navy mb-3">→ Catch Problems Before They Go Public</h4>
            <p className="text-navy/60 text-sm leading-relaxed">
              Low ratings automatically prompt customers to share what went wrong — privately, in your inbox. You see the issue, call them back, and fix it. That unhappy customer becomes a loyal one instead of a 1-star review.
            </p>
          </div>
        </div>
      </AnimateOnScroll>
    </SectionWrapper>
  );
}
