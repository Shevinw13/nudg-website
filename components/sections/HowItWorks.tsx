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
    title: "We find the bad ones",
    description: "Nudgli checks every review on your Google page and flags the 1-stars that break Google's rules.",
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
        <div className="bg-red-50 rounded-xl border-2 border-red-300 p-3">
          <p className="text-[10px] font-bold text-red-600 uppercase tracking-wide">Breaks Google&apos;s rules</p>
          <p className="text-xs font-bold text-navy mt-0.5">Never a customer</p>
        </div>
      </>
    ),
  },
  {
    title: "You report them",
    description: "Tap Report to Google. We show you exactly what to click. Takes about a minute.",
    burst: "REPORT!",
    burstColor: "#5EEAD4",
    visual: (
      <>
        <div className="bg-white rounded-xl border-2 border-navy p-3 opacity-60">
          <p className="text-[11px] font-bold text-navy">Dana W. <span className="text-amber-500">★☆☆☆☆</span></p>
          <p className="text-[11px] text-gray-600 mt-1">&ldquo;Never used this company&hellip;&rdquo;</p>
        </div>
        <div className="rounded-lg bg-teal border-2 border-navy text-white text-xs font-bold text-center py-2">Report to Google</div>
      </>
    ),
  },
  {
    title: "Your stars go up",
    description: "When Google takes a bad review down, your rating goes up. More stars, more calls.",
    burst: "4.6★!",
    visual: (
      <div className="bg-white rounded-xl border-2 border-navy p-4 text-center">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Your Google rating</p>
        <p className="mt-1 text-2xl font-black text-navy">
          <span className="text-gray-400 line-through decoration-2">4.2★</span> <span aria-hidden="true">&rarr;</span> <span className="text-teal">4.6★</span>
        </p>
        <p className="mt-1 text-[10px] text-gray-500">Example: 2 fake 1-stars removed from 20 reviews</p>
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
          <p className="mt-4 text-lg text-gray-500 max-w-lg mx-auto">Three steps. That&apos;s it.</p>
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
