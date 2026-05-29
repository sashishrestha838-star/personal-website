import { CheckCircle2, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { trustStats, siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_top_left,#dffcf0,transparent_32%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
      <div className="mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-800 shadow-sm">
            <Star className="size-4 fill-emerald-500 text-emerald-500" />
            Customer acquisition for service-led businesses
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Turn Meta Ads Into a Predictable Customer Acquisition System
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Stop wasting budget on boosted posts and random tactics. Build a
            complete lead generation system that connects strategy, funnels,
            creative, tracking, and weekly optimization.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={siteConfig.bookingUrl} className="sm:min-w-56">
              Book a Free Strategy Call
            </Button>
            <Button
              href={siteConfig.whatsappUrl}
              variant="whatsapp"
              icon="whatsapp"
              className="sm:min-w-48"
            >
              Chat on WhatsApp
            </Button>
            <Button href="#strategy-call" variant="secondary" className="sm:min-w-48">
              Get a Free Ads Audit
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-600">
            {["No fluff reporting", "Revenue-focused testing", "Clear weekly priorities"].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  {item}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-2xl shadow-slate-300/50">
            <div className="h-80 bg-[linear-gradient(135deg,#f8fafc_0%,#d1fae5_45%,#ffffff_100%)] p-6 sm:h-[30rem]">
              <div className="flex h-full flex-col justify-end rounded-[8px] border border-white/80 bg-white/50 p-5 backdrop-blur">
                <div className="mx-auto mb-8 flex w-full max-w-sm items-center justify-center rounded-[8px] bg-white px-6 py-8 shadow-2xl shadow-slate-300/60 ring-1 ring-emerald-100">
                  <Image
                    src="/digital-sashi-logo.png"
                    alt="Digital Sashi Meta Ad Expert logo"
                    width={360}
                    height={89}
                    priority
                    className="h-auto w-full"
                  />
                </div>
                <div className="rounded-[8px] bg-white p-5 shadow-lg shadow-slate-300/30">
                  <p className="text-sm font-semibold text-slate-950">
                    Digital Sashi
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A clean placeholder for your professional portrait, client
                    dashboard screenshot, or brand image.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 border-t border-slate-200 bg-white">
              {trustStats.map((stat) => (
                <div key={stat.label} className="p-4 text-center">
                  <p className="text-xl font-semibold text-slate-950">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
