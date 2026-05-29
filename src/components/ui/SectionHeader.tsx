import clsx from "clsx";
import { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
  children?: ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  inverted = false,
  children,
}: SectionHeaderProps) {
  return (
    <div
      className={clsx(
        "mx-auto mb-10 max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-left",
      )}
    >
      {eyebrow ? (
        <p
          className={clsx(
            "mb-3 text-sm font-semibold uppercase tracking-[0.18em]",
            inverted ? "text-emerald-300" : "text-emerald-700",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={clsx(
          "text-3xl font-semibold tracking-tight sm:text-4xl",
          inverted ? "text-white" : "text-slate-950",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={clsx(
            "mt-4 text-base leading-7 sm:text-lg",
            inverted ? "text-slate-300" : "text-slate-600",
          )}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
