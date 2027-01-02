import type { CSSProperties, ReactNode } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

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


// Narration caption box, like the top-left of a comic panel
function Caption({ step }: { step: number }) {
  return (
    <span className="absolute -top-4 left-4 z-20 bg-amber-300 border-[2.5px] border-navy rounded-md px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-navy shadow-[3px_3px_0_0_#0B1D3A] -rotate-2">
      Step {step}
    </span>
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

const STEPS: { title: string; description: string; burst: string; burstColor?: string; visual: ReactNode }[] = [
  {
    title: "We find them",
    description: "The Nudgli Review Score grades every negative review against Google's rules, so you know which ones Google is likely to remove.",
    burst: "FOUND!",
    burstColor: "#FCA5A5",
    visual: (
      <>
        <div className="bg-white rounded-xl border-2 border-navy p-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-navy">Dana W.</p>
            <p className="text-[10px] text-amber-500">★☆☆☆☆</p>
          </div>
          <p className="text-[11px] text-gray-600 mt-1">&ldquo;Never used this company. Stay away.&rdquo;</p>
        </div>
        <div className="bg-red-50 rounded-xl border-2 border-red-300 p-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold text-red-600 uppercase tracking-wide">Breaks Google&apos;s rules</p>
            <p className="text-xs font-bold text-navy mt-0.5">Fake engagement</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-bold text-gray-500 uppercase">Review Score</p>
            <p className="text-lg font-black text-red-600 leading-none">95</p>
          </div>
        </div>
      </>
    ),
  },
  {
    title: "We build the report",
    description: "The rule it breaks, the reason to pick and the exact steps in Google's tool. You tap submit. We track it until Google decides.",
    burst: "SUBMIT!",
    burstColor: "#5EEAD4",
    visual: (
      <div className="bg-white rounded-xl border-2 border-navy p-3 space-y-2">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Your report, ready</p>
        <div className="flex justify-between text-[11px]"><span className="text-gray-500">Rule</span><span className="font-bold text-navy">Fake engagement</span></div>
        <div className="flex justify-between text-[11px]"><span className="text-gray-500">Reason to pick</span><span className="font-bold text-navy">&ldquo;Fake engagement&rdquo;</span></div>
        <div className="flex justify-between text-[11px]"><span className="text-gray-500">Evidence</span><span className="font-bold text-navy">&ldquo;Never used this company&rdquo;</span></div>
        <div className="rounded-lg bg-teal border-2 border-navy text-white text-xs font-bold text-center py-2">Report to Google</div>
      </div>
    ),
  },
  {
    title: "You climb",
    description: "When bad reviews come down and good ones come in, your rating goes up. Google ranks better-rated businesses higher on Maps.",
    burst: "#1?",
    visual: (
      <div className="bg-white rounded-xl border-2 border-navy p-3">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide text-center">Your Google rating</p>
        <p className="mt-1 text-2xl font-black text-navy text-center">
          <span className="text-gray-400 line-through decoration-2">4.2★</span> <span aria-hidden="true">&rarr;</span> <span className="text-teal">4.6★</span>
        </p>
        <div className="mt-2 space-y-1 text-[11px]">
          <div className="flex justify-between rounded-md bg-mint border border-teal px-2 py-1 font-bold text-navy"><span>1. You</span><span>4.6★</span></div>
          <div className="flex justify-between rounded-md bg-gray-50 px-2 py-1 text-gray-600"><span>2. Competitor A</span><span>4.5★</span></div>
          <div className="flex justify-between rounded-md bg-gray-50 px-2 py-1 text-gray-600"><span>3. Competitor B</span><span>4.3★</span></div>
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works-steps" background="mint" sectionClassName="pt-6 lg:pt-10">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">How It Works</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-lg mx-auto">You tap one button. Nudgli does the rest.</p>
        </div>
      </AnimateOnScroll>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        {STEPS.map((step, i) => (
          <AnimateOnScroll key={step.title} animation="fade-slide-up" delay={i * 100} className="h-full">
            <div className={`${PANEL} h-full p-4 flex flex-col`}>
              <Caption step={i + 1} />
              <Burst text={step.burst} color={step.burstColor} className="-top-8 -right-2 md:-right-5" />
              <div className="rounded-xl border-[2.5px] border-navy p-4 pt-6 flex flex-col justify-center gap-2 md:min-h-[13rem]" style={HALFTONE}>
                {step.visual}
              </div>
              <div className="mt-4">
                <PanelText title={step.title}>{step.description}</PanelText>
              </div>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
