import { BarChart3, Image as ImageIcon } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { LogoCloud } from "@/components/ui/LogoCloud";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { results } from "@/lib/site";

export function Results() {
  return (
    <AnimatedSection id="results" className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Results and proof"
          title="Built around measurable growth, not vanity metrics"
          description="Use these placeholders for real client screenshots, dashboards, and proof as your portfolio grows."
        />

        <div className="grid gap-4 lg:grid-cols-4">
          {results.map((result) => (
            <div
              key={result.value}
              className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-4xl font-semibold tracking-tight text-slate-950">
                {result.value}
              </p>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-600">
                {result.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-950">
                  Performance dashboard placeholder
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Replace with a client-safe screenshot or reporting mockup.
                </p>
              </div>
              <BarChart3 className="size-6 text-emerald-700" />
            </div>
            <div className="grid h-72 content-end gap-3 rounded-[8px] bg-[linear-gradient(135deg,#ecfeff,#f8fafc)] p-5">
              {[68, 44, 82, 56, 92, 74, 98].map((height, index) => (
                <div key={index} className="flex items-end gap-3">
                  <span className="w-16 text-xs font-semibold text-slate-500">
                    Week {index + 1}
                  </span>
                  <span
                    className="block rounded-full bg-emerald-500"
                    style={{ width: `${height}%`, height: "12px" }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[8px] border border-dashed border-slate-300 bg-white p-6 shadow-sm">
            <ImageIcon className="mb-4 size-7 text-slate-500" />
            <h3 className="text-xl font-semibold text-slate-950">
              Screenshot proof area
            </h3>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Add real ad account screenshots, WhatsApp lead examples, CRM
              pipeline snapshots, or anonymized sales wins here.
            </p>
            <div className="mt-8">
              <LogoCloud />
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
