import type { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  value?: string;
  children?: ReactNode;
  accent?: "mint" | "coral" | "gold" | "marine";
};

const accentClasses = {
  mint: "border-mint bg-white",
  coral: "border-coral/40 bg-white",
  gold: "border-gold/60 bg-white",
  marine: "border-marine/25 bg-white"
};

export default function InfoCard({ title, value, children, accent = "mint" }: InfoCardProps) {
  return (
    <section className={`rounded-lg border p-4 shadow-soft ${accentClasses[accent]}`}>
      <p className="text-sm font-semibold uppercase tracking-normal text-ink/55">{title}</p>
      {value ? <p className="mt-2 text-2xl font-black text-ink">{value}</p> : null}
      {children ? <div className="mt-3 text-sm leading-6 text-ink/75">{children}</div> : null}
    </section>
  );
}
