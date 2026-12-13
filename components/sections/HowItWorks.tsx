import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Icon } from "@/components/ui/Icon";
import { AutoPlayVideo } from "@/components/ui/AutoPlayVideo";
import { HOW_TO_VIDEO } from "@/lib/howto";

// Comic-style How It Works. Demo data only; message text mirrors what the app actually sends.

const HALFTONE: CSSProperties = {
  backgroundImage: "radial-gradient(rgba(11,29,58,0.12) 1.2px, transparent 1.2px)",
  backgroundSize: "9px 9px",
};

const PANEL = "relative bg-white rounded-2xl border-[3px] border-navy shadow-[6px_6px_0_0_#0B1D3A]";

// Starburst "sound effect" badge
function Burst({ text, className = "", color = "#FBBF24" }: { text: string; className?: string; color?: string }) {
  const spikes = 14;
  const points = Array.from({ length: spikes * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 36;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <div className={`absolute z-20 w-20 h-20 pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[3px_3px_0_#0B1D3A]">
        <polygon points={points} fill={color} stroke="#0B1D3A" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center px-3 ${text.length > 7 ? "text-[10px]" : "text-[13px]"} font-black italic text-navy tracking-tight leading-none text-center`}>
        {text}
      </span>
    </div>
  );
}

// Comic speech bubble with a tail
function Speech({ children, className = "", tail = "left" }: { children: ReactNode; className?: string; tail?: "left" | "right" }) {
  return (
    <div className={`absolute z-10 ${className}`}>
      <div className="relative bg-white border-[2.5px] border-navy rounded-2xl px-3 py-1.5 text-xs font-bold text-navy shadow-[3px_3px_0_0_#0B1D3A]">
        {children}
        <span
          aria-hidden="true"
          className={`absolute -bottom-[9px] ${tail === "left" ? "left-4" : "right-4"} w-4 h-4 bg-white border-r-[2.5px] border-b-[2.5px] border-navy rotate-45`}
        />
      </div>
    </div>
  );
}

// Narration caption box, like the top-left of a comic panel
function Caption({ step }: { step: number }) {
  return (
    <span className="absolute -top-4 left-4 z-20 bg-amber-300 border-[2.5px] border-navy rounded-md px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-navy shadow-[3px_3px_0_0_#0B1D3A] -rotate-2">
      Step {step}
    </span>
  );
}

function Bubble({ from, children }: { from: "business" | "customer"; children: ReactNode }) {
  const isBusiness = from === "business";
  return (
    <div className={`flex ${isBusiness ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3 py-2 text-[11px] leading-snug border-2 border-navy ${
          isBusiness ? "bg-white text-navy rounded-bl-md" : "bg-teal text-white font-bold rounded-br-md"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function PanelText({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-black text-navy leading-tight">{title}</h3>
      <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{children}</p>
    </div>
  );
}

const PHONE_STEPS: { title: string; description: string; burst: string; burstColor?: string; visual: ReactNode }[] = [
  {
    title: "They reply with a rating",
    description: "Your customer gets a friendly text from your business and rates you 1 to 5. No app or link needed.",
    burst: "BZZT!",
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
    burst: "DING!",
    burstColor: "#5EEAD4",
    visual: (
      <>
        <div className="bg-white rounded-xl border-2 border-navy p-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-navy">Nudgli</p>
            <p className="text-[10px] text-gray-400">now</p>
          </div>
          <p className="text-xs text-navy mt-1">
            Jane rated you <span className="text-amber-400">★★★★★</span>
          </p>
        </div>
        <div className="rounded-lg bg-teal border-2 border-navy text-white text-xs font-bold text-center py-2">Send Google Link</div>
        <Bubble from="business">If you&apos;d like to leave us a Google review, it means the world: g.page/r/…</Bubble>
      </>
    ),
  },
  {
    title: "Hear about problems first",
    description: "Low ratings are asked what went wrong. The answer lands in your inbox so you can call and make it right.",
    burst: "FIX IT!",
    burstColor: "#FCA5A5",
    visual: (
      <>
        <Bubble from="customer">2</Bubble>
        <Bubble from="business">We&apos;re sorry to hear that. Would you mind sharing what went wrong so we can do better?</Bubble>
        <div className="bg-white rounded-xl border-2 border-amber-400 p-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold text-amber-600">Needs attention</p>
            <p className="text-xs text-navy">&ldquo;Showed up late&rdquo;</p>
          </div>
          <span className="rounded-full bg-mint border-2 border-navy text-navy text-[10px] font-bold px-3 py-0.5">Call</span>
        </div>
      </>
    ),
  },
];

const STORY_VIDEO_LABEL =
  "50-second video: a plumber loses calls to a competitor with more reviews. With Nudgli he texts each customer after the job, happy customers get his Google review link, an unhappy customer reaches him first, Review Shield helps get an unfair review removed by Google, and his rating climbs until customers call him.";

export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works" background="mint">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-lg mx-auto">
            One tap after each job. Nudgli handles the rest.
          </p>
        </div>
      </AnimateOnScroll>

      {/* 50-second story video: wide on tablet/desktop, tall on phones. Only the visible one loads. */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="max-w-5xl mx-auto mb-16">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block bg-amber-300 border-[2.5px] border-navy rounded-md px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-navy shadow-[3px_3px_0_0_#0B1D3A] -rotate-2">
              Watch
            </span>
            <h3 className="mt-4 text-3xl md:text-4xl font-black text-navy leading-tight">
              See it in 50 seconds.
            </h3>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Follow one plumber from losing calls to a competitor to winning them, one text at a time. Then scroll down for each step.
            </p>
          </div>
          <div className="relative mt-8 mx-auto w-full max-w-[340px] md:max-w-none">
            <Burst text="PLAY!" className="-top-8 -right-4 md:-right-6 z-10" />
            <div className="rounded-2xl border-[4px] border-navy bg-navy overflow-hidden shadow-[8px_8px_0_0_#0B1D3A]">
              <AutoPlayVideo
                src="/videos/story/nudgli-story-tall.mp4"
                poster="/videos/story/poster-tall.jpg"
                label={STORY_VIDEO_LABEL}
                className="block md:hidden w-full aspect-[9/16] object-cover"
              />
              <AutoPlayVideo
                src="/videos/story/nudgli-story-wide.mp4"
                poster="/videos/story/poster-wide.jpg"
                label={STORY_VIDEO_LABEL}
                className="hidden md:block w-full aspect-video object-cover"
              />
            </div>
          </div>
          <div className="mt-8 text-center">
            <a
              href="/how-to"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border-[2.5px] border-navy bg-white text-navy font-bold shadow-[3px_3px_0_0_#0B1D3A] hover:-translate-y-0.5 transition-transform"
            >
              Watch the full step-by-step guide ({HOW_TO_VIDEO.length})
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </AnimateOnScroll>

      <div className="max-w-6xl mx-auto space-y-10">
        {/* Row 1: the two illustrated panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8">
          <AnimateOnScroll animation="fade-slide-up" className="h-full">
            <div className={`${PANEL} h-full p-4`}>
              <Caption step={1} />
              <div className="relative rounded-xl overflow-hidden border-[2.5px] border-navy max-w-[320px] mx-auto -rotate-1">
                <Image
                  src="/images/comic/job-done.png"
                  alt="Illustration of a service pro shaking hands with a happy customer after finishing a job"
                  width={270}
                  height={184}
                  className="w-full h-auto"
                />
                <Speech className="top-2 right-2" tail="right">Wow, great work!</Speech>
              </div>
              <div className="mt-4">
                <PanelText title="Finish the job">Do great work, exactly like you already do. Your customer is happy.</PanelText>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-slide-up" delay={100} className="h-full">
            <div className={`${PANEL} h-full p-4`}>
              <Caption step={2} />
              <Burst text="10 SEC!" className="-top-8 -right-2 md:-right-5" />
              <div className="relative max-w-[320px] mx-auto rotate-1">
                <div className="rounded-xl overflow-hidden border-[2.5px] border-navy">
                  <Image
                    src="/images/comic/in-truck.png"
                    alt="Illustration of a service pro in his truck sending a review request from his phone"
                    width={258}
                    height={180}
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -bottom-4 -right-3 w-36 bg-white rounded-xl border-[2.5px] border-navy shadow-[3px_3px_0_0_#0B1D3A] p-2 space-y-1 rotate-3">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">Review request</p>
                  <p className="text-[11px] font-bold text-navy">Jane Smith</p>
                  <p className="text-[10px] text-gray-500">(555) 123-4567</p>
                  <div className="rounded-md bg-teal text-white text-[10px] font-bold text-center py-1">Send</div>
                </div>
              </div>
              <div className="mt-6">
                <PanelText title="Send a text before you drive off">
                  Enter the customer&apos;s name and number, then tap send. It takes under 10 seconds.
                </PanelText>
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        {/* Row 2: what happens next */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {PHONE_STEPS.map((step, i) => (
            <AnimateOnScroll key={step.title} animation="fade-slide-up" delay={i * 100} className="h-full">
              <div className={`${PANEL} h-full p-4 flex flex-col`}>
                <Caption step={i + 3} />
                <Burst text={step.burst} color={step.burstColor} className="-top-8 -right-2 md:-right-5" />
                <div className="rounded-xl border-[2.5px] border-navy p-4 pt-6 flex flex-col justify-center gap-2 md:min-h-[15rem]" style={HALFTONE}>
                  {step.visual}
                </div>
                <div className="mt-4">
                  <PanelText title={step.title}>{step.description}</PanelText>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      {/* The Nudgli Difference: the owner decides who gets the Google link */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mt-20 mb-12">
          <p className="text-sm font-black uppercase tracking-wider text-teal">The Nudgli Difference</p>
          <h3 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            You decide who gets your Google link.
          </h3>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Every rating comes to you first. See how each customer feels, then choose the next move with one tap.
          </p>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll animation="fade-slide-up" delay={100}>
        <div className={`${PANEL} max-w-6xl mx-auto p-5 md:p-8`}>
          <Burst text="YOUR CALL!" className="-top-9 -right-2 md:-right-6 !w-24 !h-24" />
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="bg-white border-[2.5px] border-navy rounded-full px-4 py-1.5 text-sm font-black text-navy shadow-[3px_3px_0_0_#0B1D3A]">
              A rating comes in…
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border-[2.5px] border-navy bg-mint p-5 flex flex-col">
              <p className="text-amber-400 text-xl tracking-wider">★★★★★</p>
              <h4 className="mt-2 text-lg font-black text-navy leading-tight">Loved it? Send your Google link.</h4>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                Tap once and your Google review link goes out while the job is still fresh. Happy customers turn into 5-star reviews.
              </p>
              <div className="mt-4 rounded-lg bg-teal border-2 border-navy text-white text-xs font-bold text-center py-2 shadow-[2px_2px_0_0_#0B1D3A]">
                Send Google Link
              </div>
            </div>

            <div className="rounded-xl border-[2.5px] border-navy bg-amber-50 p-5 flex flex-col">
              <p className="text-amber-400 text-xl tracking-wider">★★<span style={{ color: "#D1D5DB" }}>★★★</span></p>
              <h4 className="mt-2 text-lg font-black text-navy leading-tight">Not happy? Make it right, fast.</h4>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                Their feedback lands in your inbox, not on the internet. Call or text them back, fix the problem, and win them back while it&apos;s still a private conversation.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white border-2 border-navy text-navy text-xs font-bold text-center py-2 shadow-[2px_2px_0_0_#0B1D3A]">Call</div>
                <div className="rounded-lg bg-white border-2 border-navy text-navy text-xs font-bold text-center py-2 shadow-[2px_2px_0_0_#0B1D3A]">Mark Resolved</div>
              </div>
            </div>

            <div className="rounded-xl border-[2.5px] border-navy bg-white p-5 flex flex-col" style={HALFTONE}>
              <p className="text-xl">⚡</p>
              <h4 className="mt-2 text-lg font-black text-navy leading-tight">Know it went great? Skip the rating.</h4>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                Customer told you they loved it on the spot? Use Direct Google mode to send your review link right away.
              </p>
              <div className="mt-4 rounded-lg bg-navy border-2 border-navy text-white text-xs font-bold text-center py-2 shadow-[2px_2px_0_0_#0CBFA6]">
                Direct Google Link
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

    </SectionWrapper>
  );
}
