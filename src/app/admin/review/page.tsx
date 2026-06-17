"use client";

import { useState } from "react";
import { Check, X, AlertTriangle, FileText } from "lucide-react";
import { documents as seed } from "@/lib/mock-data";
import { formatNaira, formatDate, docTypeLabel } from "@/lib/format";
import TierBadge from "@/components/TierBadge";

export default function ReviewQueuePage() {
  const [queue, setQueue] = useState(seed.filter((d) => d.status === "pending"));
  const [decided, setDecided] = useState<Record<string, "approved" | "rejected">>({});

  function decide(id: string, outcome: "approved" | "rejected") {
    setDecided((prev) => ({ ...prev, [id]: outcome }));
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <p
        className="text-[11px] uppercase tracking-widest text-ink-faint"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        moderation
      </p>
      <h1
        className="mt-2 text-[26px] font-semibold text-ink"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Review queue
      </h1>
      <p className="mt-2 text-[13px] text-ink-soft">
        {queue.length} submission{queue.length !== 1 ? "s" : ""} awaiting decision.
      </p>

      <div className="mt-6 space-y-4">
        {queue.map((doc) => {
          const outcome = decided[doc.id];
          const moduleFlag = doc.docType === "coursework" && !doc.moduleCompleted;

          return (
            <div key={doc.id} className="border border-line bg-paper-raised p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="hatch flex h-14 w-11 shrink-0 items-center justify-center border border-line bg-paper">
                    <FileText className="h-4 w-4 text-ink-faint" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[11px] text-ink-faint"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {doc.docNo}
                      </span>
                      <TierBadge tier={doc.tier} />
                      <span className="text-[11px] text-ink-faint">
                        {docTypeLabel(doc.docType)}
                      </span>
                    </div>
                    <div
                      className="mt-1 text-[14px] font-medium text-ink"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {doc.title}
                    </div>
                    <div className="mt-0.5 text-[12px] text-ink-soft">
                      {doc.region} · {formatDate(doc.uploadedAt)} ·{" "}
                      {formatNaira(doc.priceNaira)} ·{" "}
                      {doc.attributed ? doc.authorName : `Anonymous (${doc.authorInitials})`}
                    </div>
                  </div>
                </div>

                {!outcome ? (
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => decide(doc.id, "rejected")}
                      className="flex items-center gap-1.5 border border-line px-3 py-1.5 text-[12px] text-ink-soft transition-colors hover:border-signal hover:text-signal"
                    >
                      <X className="h-3.5 w-3.5" /> Reject
                    </button>
                    <button
                      onClick={() => decide(doc.id, "approved")}
                      disabled={moduleFlag}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                      style={{ backgroundColor: "var(--survey-teal)" }}
                    >
                      <Check className="h-3.5 w-3.5" /> Approve &amp; publish
                    </button>
                  </div>
                ) : (
                  <span
                    className="shrink-0 px-2 py-1 text-[12px] font-medium"
                    style={{
                      color: outcome === "approved" ? "var(--survey-teal-ink)" : "var(--signal)",
                    }}
                  >
                    {outcome === "approved" ? "Approved" : "Rejected"}
                  </span>
                )}
              </div>

              {moduleFlag && !outcome && (
                <div
                  className="mt-3 flex items-start gap-2 border-t border-line pt-3 text-[12px]"
                  style={{ color: "var(--signal)" }}
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Flagged: uploader marked this as coursework from a module
                  they&apos;re still enrolled in. Approval is blocked until
                  resolved.
                </div>
              )}
            </div>
          );
        })}

        {queue.length === 0 && (
          <div className="border border-dashed border-line py-16 text-center text-[13px] text-ink-faint">
            Queue is empty.
          </div>
        )}
      </div>
    </div>
  );
}
