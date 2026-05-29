import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { painPoints, systemPillars } from "@/lib/site";

export function ProblemSolution() {
  return (
    <>
      <AnimatedSection className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="The real problem"
            title="It is not that your business cannot get leads. It is that the system is incomplete."
            description="Most businesses are not losing money because Meta Ads are broken. They are losing money because the offer, creative, funnel, follow-up, and measurement are not working together."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {painPoints.map((point) => (
              <Card key={point} className="bg-rose-50/50">
                <AlertTriangle className="mb-5 size-6 text-rose-500" />
                <p className="text-base font-medium leading-7 text-slate-800">
                  {point}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
              The solution
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Done-For-You Meta Ads Growth System
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              This is not basic ad management. It is a complete customer
              acquisition system designed to attract the right people, convert
              them into leads, and give your sales process a consistent pipeline.
            </p>
            <div className="mt-8 grid gap-3">
              {["Strategy before spend", "Funnels before scaling", "Revenue clarity before bigger budgets"].map(
                (item) => (
                  <p key={item} className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="size-5 text-emerald-300" />
                    {item}
                  </p>
                ),
              )}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {systemPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[8px] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20"
              >
                <pillar.icon className="mb-5 size-7 text-emerald-300" />
                <h3 className="text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
