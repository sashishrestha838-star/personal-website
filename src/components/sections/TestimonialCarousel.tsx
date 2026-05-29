"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonials } from "@/lib/site";

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  return (
    <AnimatedSection className="bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Testimonials"
          title="Clearer ads. Better leads. Calmer growth."
          description="Dummy client quotes ready to replace with verified testimonials."
          inverted
        />
        <div className="rounded-[8px] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 sm:p-8">
          <Quote className="mb-6 size-9 text-emerald-300" />
          <blockquote className="text-2xl font-medium leading-10 tracking-tight sm:text-3xl">
            “{testimonial.quote}”
          </blockquote>
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid size-14 place-items-center rounded-full bg-white text-lg font-semibold text-slate-950">
                {testimonial.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-slate-300">{testimonial.role}</p>
              </div>
            </div>
            <div className="rounded-full bg-emerald-300 px-4 py-2 text-sm font-bold text-slate-950">
              {testimonial.result}
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() =>
              setActive((index) =>
                index === 0 ? testimonials.length - 1 : index - 1,
              )
            }
            className="grid size-11 place-items-center rounded-full border border-white/15 text-white hover:bg-white/10"
          >
            <ChevronLeft className="size-5" />
          </button>
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show testimonial ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-2.5 rounded-full transition-all ${
                active === index ? "w-8 bg-emerald-300" : "w-2.5 bg-white/30"
              }`}
            />
          ))}
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() =>
              setActive((index) =>
                index === testimonials.length - 1 ? 0 : index + 1,
              )
            }
            className="grid size-11 place-items-center rounded-full border border-white/15 text-white hover:bg-white/10"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </AnimatedSection>
  );
}
