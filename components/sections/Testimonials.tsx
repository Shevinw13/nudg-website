"use client";
import { useState } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SAMPLE_TESTIMONIALS, TESTIMONIALS } from "@/lib/constants";

// One testimonial at a time with arrows and dots. Shows only entries marked verified.
// Layout samples appear only in local preview (NEXT_PUBLIC_PREVIEW_TESTIMONIALS=1).
export function Testimonials() {
  const preview = process.env.NEXT_PUBLIC_PREVIEW_TESTIMONIALS === "1";
  const items = preview ? SAMPLE_TESTIMONIALS : TESTIMONIALS.filter((t) => t.verified);
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;

  const count = items.length;
  const t = items[index];
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  const arrow =
    "shrink-0 w-11 h-11 rounded-full bg-white border-[2.5px] border-navy text-navy font-bold text-lg flex items-center justify-center shadow-[3px_3px_0_0_#0B1D3A] hover:-translate-y-0.5 transition-transform";

  return (
    <SectionWrapper id="testimonials" background="gray">
      <AnimateOnScroll animation="fade-slide-up">
        <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-3">What business owners say</h2>
        <p className="text-gray-500 text-center max-w-2xl mx-auto">Illustrative examples based on common feedback from service businesses.</p>
        <p className="text-gray-400 text-xs text-center mb-10 max-w-2xl mx-auto">We&apos;re collecting real customer stories and will update this section as they come in.</p>
      </AnimateOnScroll>

      <div className="max-w-3xl mx-auto" role="region" aria-roledescription="carousel" aria-label="Business owner testimonials">
        <div className="flex items-center gap-3 md:gap-6">
          <button type="button" onClick={() => go(-1)} className={`${arrow} hidden sm:flex`} aria-label="Previous testimonial">
            <span aria-hidden="true">&larr;</span>
          </button>

          <figure
            key={t.id}
            className="relative flex-1 min-h-[300px] md:min-h-[260px] bg-white rounded-2xl border border-lightGray shadow-sm p-7 md:p-10 flex flex-col"
            aria-live="polite"
            aria-label={`Testimonial ${index + 1} of ${count}`}
          >
            {preview && (
              <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wide bg-amber-300 text-navy rounded px-2 py-0.5">Sample</span>
            )}
            <span className="text-5xl leading-none text-teal font-serif" aria-hidden="true">&ldquo;</span>
            <blockquote className="mt-1 text-navy text-lg md:text-xl leading-relaxed flex-1">{t.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-mint text-teal font-bold flex items-center justify-center" aria-hidden="true">{t.name.charAt(0)}</div>
              <div>
                <p className="text-sm font-semibold text-navy">{t.name}</p>
                <p className="text-xs text-gray-500">{t.businessType}</p>
              </div>
            </figcaption>
          </figure>

          <button type="button" onClick={() => go(1)} className={`${arrow} hidden sm:flex`} aria-label="Next testimonial">
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(-1)} className={`${arrow} sm:hidden`} aria-label="Previous testimonial">
            <span aria-hidden="true">&larr;</span>
          </button>
          <div className="flex items-center gap-2">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-teal" : "w-2.5 bg-navy/20 hover:bg-navy/40"}`}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(1)} className={`${arrow} sm:hidden`} aria-label="Next testimonial">
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
