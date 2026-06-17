"use client";

import { useState } from "react";
import { Lock, ShieldCheck, Loader2 } from "lucide-react";
import { PlanDocument } from "@/lib/types";
import { formatNaira } from "@/lib/format";

export default function PurchasePanel({ doc }: { doc: PlanDocument }) {
  const [state, setState] = useState<"idle" | "processing" | "purchased">(
    "idle"
  );

  function handleBuy() {
    setState("processing");
    // In production: redirect to Paystack/Flutterwave checkout session,
    // then confirm via webhook before flipping to "purchased".
    setTimeout(() => setState("purchased"), 1100);
  }

  return (
    <div className="border border-line bg-paper-raised p-5">
      <div
        className="text-[11px] uppercase tracking-wide text-ink-faint"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        price
      </div>
      <div
        className="mt-1 text-[28px] font-semibold text-ink"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {formatNaira(doc.priceNaira)}
      </div>
      <p className="mt-1 text-[12px] text-ink-soft">
        One-time purchase. Full {doc.pageCount}pp document, permanent access.
      </p>

      {state !== "purchased" ? (
        <button
          onClick={handleBuy}
          disabled={state === "processing"}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-sm bg-stake px-4 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-70"
        >
          {state === "processing" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Confirming payment…
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5" /> Buy &amp; unlock full document
            </>
          )}
        </button>
      ) : (
        <div className="mt-4 border border-line bg-paper px-4 py-3">
          <div className="flex items-center gap-2 text-[13px] font-medium text-teal-ink" style={{ color: "var(--survey-teal-ink)" }}>
            <ShieldCheck className="h-4 w-4" style={{ color: "var(--survey-teal)" }} />
            Purchased — access granted
          </div>
          <a
            href="#"
            className="mt-2 inline-block text-[13px] underline"
            style={{ color: "var(--survey-teal-ink)" }}
          >
            Download full document (PDF)
          </a>
        </div>
      )}

      <p className="mt-3 text-[11px] leading-relaxed text-ink-faint">
        Checkout is processed by Paystack. PlanHub never stores your card
        details.
      </p>
    </div>
  );
}
