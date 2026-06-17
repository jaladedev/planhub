"use client";

import { useMemo, useState } from "react";
import { documents } from "@/lib/mock-data";
import { Tier } from "@/lib/types";
import DocumentCard from "@/components/DocumentCard";
import FilterBar from "@/components/FilterBar";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [tierFilter, setTierFilter] = useState<Tier | "all">("all");
  const [docTypeFilter, setDocTypeFilter] = useState("all");

  const published = useMemo(
    () => documents.filter((d) => d.status === "published"),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((d) => {
      if (tierFilter !== "all" && d.tier !== tierFilter) return false;
      if (docTypeFilter !== "all" && d.docType !== docTypeFilter) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [published, query, tierFilter, docTypeFilter]);

  return (
    <div>
      {/* Hero */}
      <section className="grid-field border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p
            className="text-[12px] uppercase tracking-widest text-ink-faint"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            sheet index · {published.length} published
          </p>
          <h1
            className="mt-3 max-w-2xl text-[34px] font-semibold leading-[1.15] text-ink sm:text-[42px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Town planning work, made shareable.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            License research, design proposals, and technical reports from
            practicing planners and planning students — or list your own and
            get paid when it&apos;s accessed.
          </p>
        </div>
      </section>

      {/* Listings */}
      <section className="mx-auto max-w-6xl px-5 py-8">
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          tierFilter={tierFilter}
          onTierChange={setTierFilter}
          docTypeFilter={docTypeFilter}
          onDocTypeChange={setDocTypeFilter}
        />

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="border border-dashed border-line py-16 text-center text-[13px] text-ink-faint">
            Nothing matches those filters. Try clearing the search or
            switching tiers.
          </div>
        )}
      </section>
    </div>
  );
}
