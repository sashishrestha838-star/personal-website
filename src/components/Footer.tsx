import Link from "next/link";
import Image from "next/image";
import { Camera, Mail, Phone, Share2 } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div>
          <Link href="#" className="inline-flex items-center">
            <Image
              src="/digital-sashi-logo.png"
              alt="Digital Sashi Meta Ad Expert"
              width={244}
              height={60}
              className="h-12 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            Meta Ads Growth Partner helping service businesses turn paid traffic
            into predictable qualified leads, booked calls, and revenue clarity.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            Navigation
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-950"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={siteConfig.bookingUrl}
              className="text-sm font-medium text-slate-600 hover:text-slate-950"
            >
              Book Call
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            Contact
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <Link href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-slate-950">
              <Mail className="size-4" /> {siteConfig.email}
            </Link>
            <Link href={siteConfig.whatsappUrl} className="flex items-center gap-2 hover:text-slate-950">
              <Phone className="size-4" /> {siteConfig.phone}
            </Link>
            <div className="flex gap-3 pt-2">
              <Link
                href={siteConfig.social.linkedin}
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <Share2 className="size-4" />
              </Link>
              <Link
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <Camera className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-200 pt-6 text-sm text-slate-500">
        © {new Date().getFullYear()} {siteConfig.name}. Built for predictable
        growth and qualified customer acquisition.
      </div>
    </footer>
  );
}
