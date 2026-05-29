import { CalendarCheck, MessageCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-2xl shadow-slate-300/60 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-2 gap-3">
        <Link
          href={siteConfig.bookingUrl}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white"
        >
          <CalendarCheck className="size-4" aria-hidden="true" />
          Book Call
        </Link>
        <Link
          href={siteConfig.whatsappUrl}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
        </Link>
      </div>
    </div>
  );
}
