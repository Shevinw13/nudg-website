import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Icon } from "@/components/ui/Icon";

// Comic-style How It Works. Example data; wording mirrors what the app shows.

const HALFTONE: CSSProperties = {
  backgroundImage: "radial-gradient(rgba(11,29,58,0.12) 1.2px, transparent 1.2px)",
  backgroundSize: "9px 9px",
};

const PANEL = "relative bg-white rounded-2xl border-[3px] border-navy shadow-[6px_6px_0_0_#0B1D3A]";

// Starburst "sound effect" badge
export function Burst({ text, className = "", color = "#FBBF24" }: { text: string; className?: string; color?: string }) {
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
    title: "Nudgli flags what breaks the rules",
    description: "Every new review is checked against Google's rules. If one may break them, you get an alert with the rule and the reason.",
    burst: "FLAGGED!",
    burstColor: "#FCA5A5",
    visual: (
      <>
        <div className="bg-white rounded-xl border-2 border-navy p-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-navy">Dana W.</p>
            <p className="text-[10px] text-amber-500">★☆☆☆☆</p>
          </div>
          <p className="text-[11px] text-gray-600 mt-1">&ldquo;Never used this company. My neighbor said they overcharged her&hellip;&rdquo;</p>
        </div>
        <div className="bg-red-50 rounded-xl border-2 border-red-300 p-3">
          <p className="text-[10px] font-bold text-red-600 uppercase tracking-wide">May break Google&apos;s rules</p>
          <p className="text-xs font-bold text-navy mt-0.5">Fake engagement · 95% confidence</p>
          <p className="text-[10px] text-gray-600 mt-0.5">The reviewer says they never used the business.</p>
        </div>
      </>
    ),
  },
  {
    title: "Report it through Google",
    description: "Follow the steps in Google's own review tool. Nudgli tracks the report and tells you if the review comes down.",
    burst: "REPORT!",
    burstColor: "#5EEAD4",
    visual: (
      <>
        {["Open Google's review tool", "Pick your business", "Find the review, tap Report", "Choose \u201cFake engagement\u201d"].map((t, i) => (
          <div key={t} className="flex items-center gap-2 bg-white rounded-lg border-2 border-navy px-2 py-1.5">
            <span className="w-5 h-5 rounded-full bg-teal text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
            <span className="text-[11px] text-navy">{t}</span>
          </div>
        ))}
        <div className="rounded-lg bg-mint border-2 border-navy text-navy text-[11px] font-bold text-center py-1.5">Waiting on Google&apos;s decision</div>
      </>
    ),
  },
  {
    title: "Reply to the rest",
    description: "Most bad reviews are real. For those, Nudgli writes a calm reply to what the customer actually said. Edit it, then post.",
    burst: "REPLY!",
    visual: (
      <>
        <Bubble from="customer">Tech showed up two hours late and never called. He did fix the leak, though.</Bubble>
        <Bubble from="business">Hi Tom, sorry you had to wait two hours and didn&apos;t hear from us. That&apos;s on us. Please call us so we can make this right.</Bubble>
        <div className="rounded-lg bg-teal border-2 border-navy text-white text-[11px] font-bold text-center py-1.5">Post reply to Google</div>
      </>
    ),
  },
];


export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works-steps" background="mint" sectionClassName="pt-6 lg:pt-10">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-lg mx-auto">
            Getting an unfair review taken down shouldn&apos;t be a guessing game. Here&apos;s what happens after you download Nudgli.
          </p>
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
                  alt="Illustration of a business owner with a customer after finishing a job"
                  width={270}
                  height={184}
                  className="w-full h-auto"
                />
                <Speech className="top-2 right-2" tail="right">1 new review</Speech>
              </div>
              <div className="mt-4">
                <PanelText title="Do great work">Most of your customers are happy. But one fake or unfair review can send the next caller to a competitor.</PanelText>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-slide-up" delay={100} className="h-full">
            <div className={`${PANEL} h-full p-4`}>
              <Caption step={2} />
              <Burst text="1 MIN!" className="-top-8 -right-2 md:-right-5" />
              <div className="relative max-w-[320px] mx-auto rotate-1">
                <div className="rounded-xl overflow-hidden border-[2.5px] border-navy">
                  <Image
                    src="/images/comic/in-truck.png"
                    alt="Illustration of a business owner using the Nudgli app on his phone"
                    width={258}
                    height={180}
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -bottom-4 -right-3 w-36 bg-white rounded-xl border-[2.5px] border-navy shadow-[3px_3px_0_0_#0B1D3A] p-2 space-y-1 rotate-3">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">Connect</p>
                  <p className="text-[11px] font-bold text-navy">Summit Plumbing</p>
                  <p className="text-[10px] text-gray-500">Google Business Profile</p>
                  <div className="rounded-md bg-teal text-white text-[10px] font-bold text-center py-1">Sign in with Google</div>
                </div>
              </div>
              <div className="mt-6">
                <PanelText title="Sign in with Google">
                  Sign in with the Google account that manages your Business Profile. Nudgli checks your reviews right away, and your first check is free.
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

    </SectionWrapper>
  );
}
