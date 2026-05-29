import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "whatsapp" | "ghost";

type ButtonProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: ButtonVariant;
  icon?: "arrow" | "whatsapp" | "none";
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:-translate-y-0.5 hover:bg-emerald-700",
  secondary:
    "border border-emerald-600 bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:-translate-y-0.5 hover:bg-emerald-700",
  whatsapp:
    "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:-translate-y-0.5 hover:bg-emerald-700",
  ghost: "text-slate-700 hover:bg-slate-100 hover:text-slate-950",
};

export function Button({
  className,
  children,
  variant = "primary",
  icon = "arrow",
  ...props
}: ButtonProps) {
  const Icon = icon === "whatsapp" ? MessageCircle : ArrowRight;

  return (
    <Link
      className={clsx(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950",
        variants[variant],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {icon !== "none" ? <Icon aria-hidden="true" className="size-4" /> : null}
    </Link>
  );
}
