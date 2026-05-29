import type { Metadata } from "next";
import { CalendarCheck2, ShieldCheck, Sparkles } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Strategy Call",
  description:
    "Submit your details to book a free strategy call with Sashi Meta Ads.",
};

export default function BookCallPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#dffcf0,transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <section className="pt-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Booking Form
          </p>
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Book a strategy call and send the details straight to Gmail
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Share a few details about your business, your budget, and what you
            need help with. The form will send directly to
            {` ${siteConfig.email}`}.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Card>
              <CalendarCheck2 className="mb-4 size-6 text-emerald-700" />
              <h2 className="font-semibold text-slate-950">Quick review</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                We review your request and reply with next steps.
              </p>
            </Card>
            <Card>
              <ShieldCheck className="mb-4 size-6 text-emerald-700" />
              <h2 className="font-semibold text-slate-950">Private</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your details go straight to your Gmail inbox.
              </p>
            </Card>
            <Card>
              <Sparkles className="mb-4 size-6 text-emerald-700" />
              <h2 className="font-semibold text-slate-950">Clear next step</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                The call is positioned around your goals, not guesswork.
              </p>
            </Card>
          </div>
        </section>

        <section className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
          <BookingForm />
        </section>
      </div>
    </main>
  );
}
