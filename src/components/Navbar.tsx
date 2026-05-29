"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { navLinks, siteConfig } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link href="#" className="flex items-center" aria-label="Home">
          <Image
            src="/digital-sashi-logo.png"
            alt="Digital Sashi Meta Ad Expert"
            width={203}
            height={50}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={siteConfig.whatsappUrl} variant="secondary" icon="whatsapp">
            WhatsApp
          </Button>
          <Button href={siteConfig.bookingUrl}>Book Call</Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-5 shadow-xl shadow-slate-200/70 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-[8px] px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Button href={siteConfig.bookingUrl} onClick={() => setOpen(false)}>
                Book a Free Strategy Call
              </Button>
              <Button
                href={siteConfig.whatsappUrl}
                variant="whatsapp"
                icon="whatsapp"
                onClick={() => setOpen(false)}
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
