import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SAMPLE_TESTIMONIALS, TESTIMONIALS } from "@/lib/constants";
// Shows only real, verified testimonials. Renders nothing until at least one exists.
// Layout samples appear only in local preview (NEXT_PUBLIC_PREVIEW_TESTIMONIALS=1), never in production.
export function Testimonials() {
  const preview = process.env.NEXT_PUBLIC_PREVIEW_TESTIMONIALS === "1";
  const items = preview ? SAMPLE_TESTIMONIALS : TESTIMONIALS.filter((t) => t.verified);
  if (items.length === 0) return null;
  return (
    <SectionWrapper id="testimonials" background="gray">
      <AnimateOnScroll animation="fade-slide-up">
        <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-3">What business owners say</h2>
        <p className="text-gray-500 text-center max-w-2xl mx-auto">Illustrative examples based on common feedback from service businesses.</p>
        <p className="text-gray-400 text-xs text-center mb-10 max-w-2xl mx-auto">We&apos;re collecting real customer stories and will update this section as they come in.</p>
      </AnimateOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((t, i) => (
          <AnimateOnScroll key={t.id} animation="fade-slide-up" delay={i * 80}>
            <figure className="relative h-full bg-white rounded-2xl border border-lightGray shadow-sm p-6 flex flex-col">
              {preview && (
                <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wide bg-amber-300 text-navy rounded px-2 py-0.5">Sample</span>
              )}
              <blockquote className="text-navy text-base leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-mint text-teal font-bold flex items-center justify-center" aria-hidden="true">{t.name.charAt(0)}</div>
                <div>
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.businessType}</p>
                </div>
              </figcaption>
            </figure>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
