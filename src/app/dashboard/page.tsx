"use client";

import { useState } from "react";
import { TrendingUp, Wallet, ShoppingBag } from "lucide-react";
import { documents, purchases, payouts } from "@/lib/mock-data";
import { formatNaira, formatDate } from "@/lib/format";

const CURRENT_UPLOADER = "Tunde Adeyemi";

export default function DashboardPage() {
  const [tab, setTab] = useState<"selling" | "buying">("selling");

  const myListings = documents.filter((d) => d.authorName === CURRENT_UPLOADER);
  const myPayouts = payouts.filter((p) => p.uploaderName === CURRENT_UPLOADER);
  const owed = myPayouts.filter((p) => p.status === "owed").reduce((s, p) => s + p.amountNaira, 0);
  const lifetimePurchases = myListings.reduce((s, d) => s + d.purchaseCount, 0);

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <p
        className="text-[11px] uppercase tracking-widest text-ink-faint"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        account
      </p>
      <h1
        className="mt-2 text-[26px] font-semibold text-ink"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Dashboard
      </h1>

      <div className="mt-6 flex gap-1 border border-line bg-paper-raised p-1 w-fit">
        {(["selling", "buying"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="rounded-sm px-4 py-1.5 text-[12px] font-medium capitalize transition-colors"
            style={{
              backgroundColor: tab === t ? "var(--ink)" : "transparent",
              color: tab === t ? "var(--paper)" : "var(--ink-soft)",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "selling" ? (
        <div className="mt-6 space-y-6">
          {/* Stat strip */}
          <div className="grid grid-cols-3 border border-line">
            <Stat icon={TrendingUp} label="lifetime purchases" value={String(lifetimePurchases)} />
            <Stat icon={Wallet} label="owed to you" value={formatNaira(owed)} border />
            <Stat icon={ShoppingBag} label="listings" value={String(myListings.length)} />
          </div>

          {/* Listings */}
          <div>
            <h2 className="text-[13px] font-medium text-ink">Your listings</h2>
            <div className="mt-3 border border-line">
              {myListings.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-3 text-[13px] last:border-b-0"
                >
                  <div>
                    <span className="text-ink">{doc.title}</span>
                    <span
                      className="ml-2 text-[11px] text-ink-faint"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {doc.docNo}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[12px] text-ink-soft">
                    <span>{doc.purchaseCount} sold</span>
                    <span>{formatNaira(doc.priceNaira)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payout ledger */}
          <div>
            <h2 className="text-[13px] font-medium text-ink">Payout ledger</h2>
            <div className="mt-3 border border-line">
              {myPayouts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between border-b border-line p-3 text-[13px] last:border-b-0"
                >
                  <span className="text-ink-soft">{p.period}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-ink">{formatNaira(p.amountNaira)}</span>
                    <span
                      className="px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        backgroundColor:
                          p.status === "paid" ? "rgba(47,107,94,0.12)" : "rgba(185,132,44,0.14)",
                        color: p.status === "paid" ? "var(--survey-teal-ink)" : "var(--mustard-ink)",
                      }}
                    >
                      {p.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-ink-faint">
              Payouts are processed manually on the 1st of each month via bank transfer.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-6">
          <h2 className="text-[13px] font-medium text-ink">Your purchases</h2>
          <div className="mt-3 border border-line">
            {purchases.map((p) => {
              const doc = documents.find((d) => d.id === p.documentId);
              return (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-3 text-[13px] last:border-b-0"
                >
                  <div>
                    <span className="text-ink">{doc?.title ?? "Untitled"}</span>
                    <span className="ml-2 text-[12px] text-ink-faint">
                      {formatDate(p.purchasedAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-ink-soft">{formatNaira(p.amountNaira)}</span>
                    <a href="#" className="text-[12px] underline" style={{ color: "var(--survey-teal-ink)" }}>
                      Download
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  border,
}: {
  icon: typeof TrendingUp;
  label: string;
  value: string;
  border?: boolean;
}) {
  return (
    <div className={`p-4 ${border ? "border-x border-line" : ""}`}>
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-ink-faint" style={{ fontFamily: "var(--font-mono)" }}>
        <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
        {label}
      </div>
      <div
        className="mt-1 text-[20px] font-semibold text-ink"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </div>
    </div>
  );
}
