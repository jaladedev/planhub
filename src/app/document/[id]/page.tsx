import { notFound } from "next/navigation";
import { Lock, Star, FileText } from "lucide-react";
import { getDocumentById } from "@/lib/mock-data";
import { formatDate, docTypeLabel } from "@/lib/format";
import TierBadge from "@/components/TierBadge";
import PurchasePanel from "@/components/PurchasePanel";

export default async function DocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = getDocumentById(id);
  if (!doc) notFound();

  const displayName = doc.attributed ? doc.authorName : doc.authorInitials;
  const lockedPages = Math.max(doc.pageCount - doc.previewPages, 0);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <div
        className="text-[11px] uppercase tracking-wide text-ink-faint"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {doc.docNo} · {docTypeLabel(doc.docType)}
      </div>

      <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
        <h1
          className="max-w-3xl text-[26px] font-semibold leading-tight text-ink sm:text-[30px]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {doc.title}
        </h1>
        <TierBadge tier={doc.tier} />
      </div>

      <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-ink-soft">
        {doc.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {doc.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-sm border border-line px-2 py-0.5 text-[11px] text-ink-soft"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        {/* Left: preview + details */}
        <div>
          {/* Preview pages */}
          <div className="border border-line bg-paper-raised">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="text-[12px] font-medium text-ink">
                Preview — {doc.previewPages} of {doc.pageCount} pages
              </span>
              {doc.ratingCount > 0 && (
                <span className="flex items-center gap-1 text-[12px] text-ink-soft">
                  <Star className="h-3.5 w-3.5 fill-current text-stake" />
                  {doc.rating.toFixed(1)} ({doc.ratingCount})
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
              {Array.from({ length: doc.previewPages }).map((_, i) => (
                <div
                  key={i}
                  className="hatch flex aspect-[3/4] items-center justify-center border border-line bg-paper"
                >
                  <FileText className="h-6 w-6 text-ink-faint" strokeWidth={1.5} />
                </div>
              ))}
              {lockedPages > 0 && (
                <div className="flex aspect-[3/4] flex-col items-center justify-center gap-2 border border-dashed border-line bg-paper text-ink-faint">
                  <Lock className="h-5 w-5" strokeWidth={1.5} />
                  <span className="text-[11px]" style={{ fontFamily: "var(--font-mono)" }}>
                    +{lockedPages} pages locked
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Full title block */}
          <div
            className="mt-6 grid grid-cols-2 border border-line text-[12px] sm:grid-cols-4"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {[
              ["doc no", doc.docNo],
              ["region", doc.region],
              ["submitted", formatDate(doc.uploadedAt)],
              ["pages", String(doc.pageCount)],
              ["by", displayName ?? "—"],
              ["org / school", doc.institutionOrFirm ?? "—"],
              ["purchases", String(doc.purchaseCount)],
              ["status", doc.status],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-r border-line p-3 last:border-r-0">
                <div className="text-ink-faint">{label}</div>
                <div className="mt-0.5 truncate text-ink">{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: purchase */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <PurchasePanel doc={doc} />
        </div>
      </div>
    </div>
  );
}
