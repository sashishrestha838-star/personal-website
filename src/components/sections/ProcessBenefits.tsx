import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { benefits, processSteps } from "@/lib/site";

export function ProcessBenefits() {
  return (
    <>
      <AnimatedSection id="process" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Process"
            title="A clear path from scattered ads to scalable acquisition"
            description="You always know what is happening, why it matters, and what decision comes next."
          />
          <div className="grid gap-4 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Card key={step.title} className="relative overflow-hidden">
                <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-emerald-50 text-2xl font-bold text-emerald-700 ring-1 ring-emerald-100">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative">
                  <div className="mb-5 grid size-12 place-items-center rounded-[8px] bg-slate-950 text-white">
                    <step.icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Benefits"
            title="What changes when your acquisition system finally makes sense"
            description="The outcome is not more ad activity. The outcome is a business owner who can make growth decisions with confidence."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <benefit.icon className="mb-4 size-6 text-emerald-700" />
                <h3 className="font-semibold text-slate-950">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
