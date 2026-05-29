"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  budget: string;
  goal: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  budget: "",
  goal: "",
};

export function BookingForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/book-call", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Something went wrong.");
      }

      setStatus("success");
      setMessage(
        "Thanks. Your request has been sent to Sashi's Gmail inbox, and we'll follow up shortly.",
      );
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Could not submit the form.",
      );
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Full Name
          <input
            required
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
            className="min-h-12 rounded-[8px] border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            placeholder="Your full name"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Email Address
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
            className="min-h-12 rounded-[8px] border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            placeholder="you@email.com"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Business Name
          <input
            required
            value={form.company}
            onChange={(event) =>
              setForm((current) => ({ ...current, company: event.target.value }))
            }
            className="min-h-12 rounded-[8px] border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            placeholder="Your company or brand"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Phone / WhatsApp
          <input
            required
            value={form.phone}
            onChange={(event) =>
              setForm((current) => ({ ...current, phone: event.target.value }))
            }
            className="min-h-12 rounded-[8px] border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            placeholder="+977 98XXXXXXXX"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Monthly Ad Budget
        <select
          required
          value={form.budget}
          onChange={(event) =>
            setForm((current) => ({ ...current, budget: event.target.value }))
          }
          className="min-h-12 rounded-[8px] border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
        >
          <option value="">Select a budget range</option>
          <option value="$300-$1,000">$300 - $1,000</option>
          <option value="$1,000-$3,000">$1,000 - $3,000</option>
          <option value="$3,000-$10,000">$3,000 - $10,000</option>
          <option value="$10,000+">$10,000+</option>
        </select>
      </label>

      <label className="grid gap-2 text-sm font-medium text-slate-700">
        What do you want help with?
        <textarea
          required
          rows={5}
          value={form.goal}
          onChange={(event) =>
            setForm((current) => ({ ...current, goal: event.target.value }))
          }
          className="rounded-[8px] border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          placeholder="Tell us about your current challenge, offer, and what you want the campaign to achieve."
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Book Strategy Call
              <ArrowRight className="size-4" />
            </>
          )}
        </button>
        <Button href={siteConfig.whatsappUrl} variant="secondary" icon="whatsapp">
          Chat on WhatsApp
        </Button>
      </div>

      {message ? (
        <div
          className={`flex items-start gap-3 rounded-[8px] border p-4 text-sm ${
            status === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <span>{message}</span>
        </div>
      ) : null}
    </form>
  );
}
