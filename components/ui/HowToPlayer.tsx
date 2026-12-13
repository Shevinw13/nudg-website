"use client";

import { useRef } from "react";
import { HOW_TO_CHAPTERS, HOW_TO_VIDEO } from "@/lib/howto";

// The full how-to video with closed captions and a clickable chapter list.
// preload="none": nothing downloads until the visitor presses play or picks a chapter.
export function HowToPlayer() {
  const ref = useRef<HTMLVideoElement>(null);

  const jump = (seconds: number) => {
    const video = ref.current;
    if (!video) return;
    video.currentTime = seconds;
    video.play().catch(() => {
      /* playback blocked: the visitor can press play */
    });
    video.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
      <div className="rounded-2xl border-[3px] border-navy bg-navy overflow-hidden shadow-[8px_8px_0_0_#0B1D3A]">
        <video
          ref={ref}
          className="block w-full aspect-video"
          src={HOW_TO_VIDEO.src}
          poster={HOW_TO_VIDEO.poster}
          controls
          playsInline
          preload="none"
          aria-label="Step-by-step Nudgli how-to video: account setup, connecting Google, texting, sending requests, the inbox, customers, QR code, Review Shield, results, settings, and tips"
        >
          <track kind="captions" src={HOW_TO_VIDEO.captions} srcLang="en" label="English" />
          <track kind="chapters" src={HOW_TO_VIDEO.chapters} srcLang="en" label="Chapters" />
        </video>
      </div>

      <nav aria-label="Video chapters">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">Jump to a topic</h2>
        <ol className="space-y-1">
          {HOW_TO_CHAPTERS.map((c) => (
            <li key={c.title}>
              <button
                type="button"
                onClick={() => jump(c.seconds)}
                className="w-full flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-lg text-left hover:bg-mint focus-visible:outline-2 focus-visible:outline-teal transition-colors"
              >
                <span className="font-bold text-teal tabular-nums w-10 shrink-0">{c.label}</span>
                <span className="text-navy font-medium">{c.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
