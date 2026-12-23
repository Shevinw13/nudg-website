import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const CUSTOMER_FEATURES = [
  {
    icon: "users",
    title: "Saved automatically",
    description: "Everyone you text is saved with their name, phone, address, the job, and how they rated you.",
  },
  {
    icon: "zap",
    title: "Find anyone fast",
    description: "Search by name, phone, address or job.",
  },
  {
    icon: "bell",
    title: "Know who to follow up with",
    description: "See who is waiting on a call back and who is ready to ask again. No more notebook or lost numbers.",
  },
  {
    icon: "phone",
    title: "Bring in your current customers",
    description: "Import from your contacts or a spreadsheet. Importing never sends a text.",
  },
];

export function CustomerList() {
  return (
    <SectionWrapper id="customers" background="white">
      <AnimateOnScroll animation="fade-slide-up">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            A customer CRM that builds itself.
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Every customer you text is saved for you. Nothing to set up.
          </p>
        </div>
      </AnimateOnScroll>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {CUSTOMER_FEATURES.map((feature, index) => (
          <AnimateOnScroll key={feature.title} animation="fade-slide-up" delay={index * 100}>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-mint flex items-center justify-center mx-auto mb-3">
                <Icon name={feature.icon} size={22} className="text-teal" ariaHidden />
              </div>
              <h3 className="text-base font-semibold text-navy mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
