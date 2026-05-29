import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/lib/site";

export function Services() {
  return (
    <AnimatedSection id="services" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Services"
          title="Everything needed to turn attention into qualified demand"
          description="Each service is designed around one outcome: better leads, clearer decisions, and a system you can scale without guessing."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title}>
              <div className="mb-5 grid size-12 place-items-center rounded-[8px] bg-emerald-50 text-emerald-700">
                <service.icon className="size-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-slate-950">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-600">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
