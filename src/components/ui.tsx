import type { ReactNode } from "react";

export function Section({ id, alt, children }: { id?: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 md:py-20 ${alt ? "bg-surface" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}

export function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-primary" />
      {text && <p className="mt-4 text-base leading-relaxed">{text}</p>}
    </div>
  );
}

export function Avatar({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const initials = name.replace(/^Dr\.?\s*(Lady\s*)?/i, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  const dim = size === "lg" ? "h-28 w-28 text-3xl" : "h-14 w-14 text-lg";
  return (
    <div className={`${dim} flex shrink-0 items-center justify-center rounded-full bg-primary-soft font-bold text-primary-dark ring-4 ring-white`}>
      {initials}
    </div>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark";
export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-md border border-white/80 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-primary-dark";
