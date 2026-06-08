import { classNames } from "@/lib/format";

type StatusBadgeProps = {
  label: string;
  tone?: "ok" | "warn" | "info" | "neutral";
};

const tones = {
  ok: "bg-mint text-ink",
  warn: "bg-gold/45 text-ink",
  info: "bg-marine text-white",
  neutral: "bg-ink/10 text-ink/75"
};

export default function StatusBadge({ label, tone = "neutral" }: StatusBadgeProps) {
  return <span className={classNames("inline-flex rounded-md px-2.5 py-1 text-xs font-bold", tones[tone])}>{label}</span>;
}
