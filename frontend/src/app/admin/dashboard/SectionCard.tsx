"use client";

import { RiCheckLine } from "@remixicon/react";

export const inputClass =
  "w-full rounded-md border border-black/15 bg-white px-3 py-2.5 text-sm text-black placeholder-black/30 outline-none transition focus:border-[#0022FF] focus:ring-2 focus:ring-[#0022FF]/20";
export const labelClass = "text-xs font-semibold uppercase tracking-[0.08em] text-black/70";
export const smallButtonClass =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold text-black transition hover:border-black/40";

export function LabelRow({
  label,
  required,
  count,
  htmlFor,
}: {
  label: string;
  required?: boolean;
  count?: number;
  htmlFor?: string;
}) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
        {required ? <span className="ml-1 text-[#0022FF]">*</span> : null}
      </label>
      {typeof count === "number" ? (
        <span className="shrink-0 text-[11px] text-black/40">{count} characters</span>
      ) : null}
    </div>
  );
}

export function SectionCard({
  title,
  subtitle,
  checks,
  children,
}: {
  title: string;
  subtitle: string;
  checks: boolean[];
  children: React.ReactNode;
}) {
  const filled = checks.filter(Boolean).length;
  const total = checks.length;
  const missing = total - filled;
  const complete = missing === 0;
  return (
    <section className="rounded-lg border border-black/10 bg-white p-5 md:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-black/10 pb-4">
        <div>
          <h2 style={{ fontFamily: "var(--ff-head)" }} className="text-xl leading-tight text-black">
            {title}
          </h2>
          <p className="mt-1 text-xs text-black/45">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-black/50">
            {filled}/{total} filled
          </span>
          {complete ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0022FF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
              <RiCheckLine className="h-3.5 w-3.5" />
              Complete
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full border border-black/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-black/50">
              {missing} missing
            </span>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}
