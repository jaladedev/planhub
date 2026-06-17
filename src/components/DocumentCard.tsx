import Link from "next/link";
import { Star } from "lucide-react";
import { PlanDocument } from "@/lib/types";
import { formatNaira, docTypeLabel } from "@/lib/format";
import TierBadge from "./TierBadge";

export default function DocumentCard({ doc }: { doc: PlanDocument }) {
  const displayName = doc.attributed ? doc.authorName : doc.authorInitials;

  return (
    <Link
      href={`/document/${doc.id}`}
      className="group block border border-line bg-paper-raised transition-colors hover:border-line-strong"
    >
      {/* Sheet header */}
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span
          className="text-[11px] uppercase tracking-wide text-ink-faint"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {docTypeLabel(doc.docType)}
        </span>
        <TierBadge tier={doc.tier} />
      </div>

      {/* Sketch field */}
      <div className="hatch relative h-28 border-b border-line bg-paper" aria-hidden="true">
        <div className="absolute bottom-2 right-2 rounded-sm bg-paper-raised px-1.5 py-0.5 text-[10px] text-ink-faint" style={{ fontFamily: "var(--font-mono)" }}>
          {doc.pageCount}pp · preview {doc.previewPages}pp
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-3">
        <h3
          className="text-[15px] leading-snug font-medium text-ink group-hover:underline"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {doc.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-soft">
          {doc.summary}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {doc.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-line px-1.5 py-0.5 text-[11px] text-ink-soft"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Title block, footer strip with grid cells */}
      <div
        className="grid grid-cols-4 border-t border-line text-[11px]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <div className="border-r border-line px-3 py-2">
          <div className="text-ink-faint">doc no</div>
          <div className="text-ink">{doc.docNo}</div>
        </div>
        <div className="border-r border-line px-3 py-2">
          <div className="text-ink-faint">by</div>
          <div className="truncate text-ink">{displayName}</div>
        </div>
        <div className="border-r border-line px-3 py-2">
          <div className="text-ink-faint">rating</div>
          <div className="flex items-center gap-1 text-ink">
            {doc.ratingCount > 0 ? (
              <>
                <Star className="h-3 w-3 fill-current text-stake" />
                {doc.rating.toFixed(1)}
              </>
            ) : (
              <span className="text-ink-faint">new</span>
            )}
          </div>
        </div>
        <div className="px-3 py-2 font-medium text-ink">
          <div className="text-ink-faint" style={{ fontFamily: "var(--font-mono)" }}>
            price
          </div>
          {formatNaira(doc.priceNaira)}
        </div>
      </div>
    </Link>
  );
}
