"use client";

import { Search } from "lucide-react";
import { Tier } from "@/lib/types";

interface Props {
  query: string;
  onQueryChange: (v: string) => void;
  tierFilter: Tier | "all";
  onTierChange: (v: Tier | "all") => void;
  docTypeFilter: string;
  onDocTypeChange: (v: string) => void;
}

const docTypes = [
  { value: "all", label: "All types" },
  { value: "research", label: "Research" },
  { value: "design-proposal", label: "Design proposal" },
  { value: "technical-report", label: "Technical report" },
  { value: "template", label: "Template" },
  { value: "coursework", label: "Coursework" },
];

export default function FilterBar({
  query,
  onQueryChange,
  tierFilter,
  onTierChange,
  docTypeFilter,
  onDocTypeChange,
}: Props) {
  return (
    <div className="flex flex-col gap-3 border border-line bg-paper-raised p-3 sm:flex-row sm:items-center">
      <div className="flex flex-1 items-center gap-2 border border-line bg-paper px-3 py-2">
        <Search className="h-4 w-4 text-ink-faint" strokeWidth={1.75} />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by topic, region, or tag"
          className="w-full bg-transparent text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
        />
      </div>

      <div className="flex gap-1 border border-line bg-paper p-1">
        {(["all", "professional", "student"] as const).map((t) => (
          <button
            key={t}
            onClick={() => onTierChange(t)}
            className="rounded-sm px-3 py-1.5 text-[12px] font-medium capitalize transition-colors"
            style={{
              backgroundColor: tierFilter === t ? "var(--ink)" : "transparent",
              color: tierFilter === t ? "var(--paper)" : "var(--ink-soft)",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <select
        value={docTypeFilter}
        onChange={(e) => onDocTypeChange(e.target.value)}
        className="border border-line bg-paper px-3 py-2 text-[13px] text-ink-soft focus:outline-none"
      >
        {docTypes.map((d) => (
          <option key={d.value} value={d.value}>
            {d.label}
          </option>
        ))}
      </select>
    </div>
  );
}
