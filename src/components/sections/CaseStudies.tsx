import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { caseStudies } from "@/lib/site";

export function CaseStudies() {
  return (
    <AnimatedSection id="case-studies" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Case studies"
          title="Practical growth stories your best prospects can recognize"
          description="Each story shows the challenge, the system, and the business outcome."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <Card key={study.title} className="flex h-full flex-col">
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {study.industry}
                </span>
                <ArrowUpRight className="size-5 text-emerald-700" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                {study.title}
              </h3>
              <div className="mt-6 grid gap-4 text-sm leading-6 text-slate-600">
                <p>
                  <span className="font-semibold text-slate-950">Challenge:</span>{" "}
                  {study.challenge}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Strategy:</span>{" "}
                  {study.strategy}
                </p>
              </div>
              <div className="mt-6 grid gap-2">
                {study.results.map((result) => (
                  <span
                    key={result}
                    className="rounded-[8px] bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800"
                  >
                    {result}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
