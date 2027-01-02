import { Icon } from "@/components/ui/Icon";
import { INDUSTRIES } from "@/lib/constants";

// Slim "is this for me?" strip right under the hero, where nearly every
// visitor still sees it.
export function IndustryStrip() {
  return (
    <section aria-label="Businesses Nudgli is built for" className="bg-gray border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
          Built for businesses that run on Google reviews
        </p>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {INDUSTRIES.map((industry) => (
            <li key={industry.name} className="flex items-center gap-2 text-sm font-medium text-navy">
              <Icon name={industry.icon} size={18} className="text-teal" ariaHidden />
              {industry.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
