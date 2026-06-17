import { Tier } from "@/lib/types";

export default function TierBadge({ tier }: { tier: Tier }) {
  const isPro = tier === "professional";
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide"
      style={{
        fontFamily: "var(--font-mono)",
        backgroundColor: isPro ? "rgba(47,107,94,0.12)" : "rgba(185,132,44,0.14)",
        color: isPro ? "var(--survey-teal-ink)" : "var(--mustard-ink)",
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: isPro ? "var(--survey-teal)" : "var(--mustard)" }}
      />
      {isPro ? "Professional" : "Student"}
    </span>
  );
}
