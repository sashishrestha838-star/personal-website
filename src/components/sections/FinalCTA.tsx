import { CalendarCheck, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export function FinalCTA() {
  return (
    <AnimatedSection
      id="strategy-call"
      className="px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[8px] bg-slate-950 text-white shadow-2xl shadow-slate-300">
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_0.7fr] lg:p-12">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Limited onboarding spots available
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Stop guessing. Stop boosting random posts. Build a predictable
              growth system.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Get a free strategy call or ads audit and leave with clear next
              steps for lead quality, funnel conversion, and campaign structure.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={siteConfig.bookingUrl}>
                Book a Free Strategy Call
              </Button>
              <Button
                href={siteConfig.whatsappUrl}
                variant="whatsapp"
                icon="whatsapp"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>
          <div className="grid content-center gap-4">
            {[
              ["Audit", "Find what is wasting spend"],
              ["Roadmap", "Prioritize the next 30 days"],
              ["Offer Fit", "Clarify your strongest angle"],
            ].map(([title, text]) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-[8px] border border-white/10 bg-white/[0.06] p-4"
              >
                {title === "Audit" ? (
                  <CalendarCheck className="mt-1 size-5 text-emerald-300" />
                ) : (
                  <MessageCircle className="mt-1 size-5 text-emerald-300" />
                )}
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
