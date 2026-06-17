"use client";

import { useState } from "react";
import { UploadCloud, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Tier, DocType } from "@/lib/types";

const docTypesByTier: Record<Tier, { value: DocType; label: string }[]> = {
  professional: [
    { value: "research", label: "Research" },
    { value: "design-proposal", label: "Design proposal" },
    { value: "technical-report", label: "Technical report" },
    { value: "template", label: "Template" },
  ],
  student: [
    { value: "research", label: "Research / thesis" },
    { value: "design-proposal", label: "Studio design proposal" },
    { value: "coursework", label: "Coursework / assignment" },
  ],
};

export default function UploadPage() {
  const [tier, setTier] = useState<Tier>("professional");
  const [docType, setDocType] = useState<DocType>("research");
  const [moduleCompleted, setModuleCompleted] = useState(true);
  const [anonymize, setAnonymize] = useState(false);
  const [confirmedRights, setConfirmedRights] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const showModuleCheck = tier === "student" && docType === "coursework";
  const blockedByModule = showModuleCheck && !moduleCompleted;
  const canSubmit = confirmedRights && !blockedByModule;

  function handleTierChange(next: Tier) {
    setTier(next);
    setDocType(docTypesByTier[next][0].value);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9" style={{ color: "var(--survey-teal)" }} />
        <h1
          className="mt-4 text-[22px] font-semibold text-ink"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Submitted for review
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
          A moderator will check the submission against the content-scope
          rules before it's listed. This usually takes 1–2 business days.
          You&apos;ll be notified by email either way.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-[13px] underline text-ink-soft"
        >
          Submit another document
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <p
        className="text-[11px] uppercase tracking-widest text-ink-faint"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        new submission
      </p>
      <h1
        className="mt-2 text-[26px] font-semibold text-ink"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Submit your work
      </h1>
      <p className="mt-2 text-[13px] text-ink-soft">
        Every submission goes through manual review before it&apos;s listed.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canSubmit) setSubmitted(true);
        }}
        className="mt-8 space-y-6"
      >
        {/* Tier */}
        <div>
          <label className="text-[12px] font-medium text-ink">
            What kind of work is this?
          </label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {(["professional", "student"] as const).map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => handleTierChange(t)}
                className="border px-4 py-3 text-left text-[13px] transition-colors"
                style={{
                  borderColor: tier === t ? "var(--ink)" : "var(--line)",
                  backgroundColor: tier === t ? "var(--paper-raised)" : "var(--paper)",
                }}
              >
                <div className="font-medium text-ink">
                  {t === "professional" ? "Professional / practice work" : "Academic / student work"}
                </div>
                <div className="mt-0.5 text-[11px] text-ink-soft">
                  {t === "professional"
                    ? "Research, proposals, technical reports — listed in the Professional Library"
                    : "Graded coursework or studio work — listed in the Student Resource Hub"}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Doc type */}
        <div>
          <label className="text-[12px] font-medium text-ink">Document type</label>
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value as DocType)}
            className="mt-2 w-full border border-line bg-paper px-3 py-2 text-[13px] text-ink focus:outline-none"
          >
            {docTypesByTier[tier].map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        {/* Title + summary */}
        <div>
          <label className="text-[12px] font-medium text-ink">Title</label>
          <input
            required
            placeholder="e.g. Transit-oriented redevelopment framework for Yaba rail corridor"
            className="mt-2 w-full border border-line bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
          />
        </div>
        <div>
          <label className="text-[12px] font-medium text-ink">Summary</label>
          <textarea
            required
            rows={3}
            placeholder="What does this document cover, and who is it useful for?"
            className="mt-2 w-full border border-line bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
          />
        </div>

        {/* Region + price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[12px] font-medium text-ink">Region</label>
            <input
              required
              placeholder="e.g. Lagos, Nigeria"
              className="mt-2 w-full border border-line bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[12px] font-medium text-ink">Price (₦)</label>
            <input
              required
              type="number"
              min={tier === "student" ? 500 : 2000}
              placeholder={tier === "student" ? "1500" : "15000"}
              className="mt-2 w-full border border-line bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </div>
        </div>

        {/* File */}
        <div>
          <label className="text-[12px] font-medium text-ink">File</label>
          <div className="mt-2 flex flex-col items-center justify-center gap-2 border border-dashed border-line bg-paper px-4 py-8 text-center">
            <UploadCloud className="h-6 w-6 text-ink-faint" strokeWidth={1.5} />
            <span className="text-[12px] text-ink-soft">
              PDF, up to 50MB. A watermarked preview is generated automatically.
            </span>
          </div>
        </div>

        {/* Module-status check, only for coursework */}
        {showModuleCheck && (
          <div className="border border-line bg-paper-raised p-4">
            <label className="flex items-start gap-2.5 text-[13px] text-ink">
              <input
                type="checkbox"
                checked={moduleCompleted}
                onChange={(e) => setModuleCompleted(e.target.checked)}
                className="mt-0.5"
              />
              This work is from a module I have already completed and been
              graded on — not one I&apos;m currently enrolled in.
            </label>
            {blockedByModule && (
              <div className="mt-3 flex items-start gap-2 text-[12px]" style={{ color: "var(--signal)" }}>
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Coursework from active modules can&apos;t be listed. Submit
                this once the module is complete and graded.
              </div>
            )}
          </div>
        )}

        {/* Anonymize */}
        <div className="border border-line bg-paper-raised p-4">
          <label className="flex items-start gap-2.5 text-[13px] text-ink">
            <input
              type="checkbox"
              checked={anonymize}
              onChange={(e) => setAnonymize(e.target.checked)}
              className="mt-0.5"
            />
            List this anonymously (your name, ID, and institution are stripped
            before publishing — initials only)
          </label>
        </div>

        {/* Rights confirmation */}
        <div className="border border-line bg-paper-raised p-4">
          <label className="flex items-start gap-2.5 text-[13px] text-ink">
            <input
              type="checkbox"
              checked={confirmedRights}
              onChange={(e) => setConfirmedRights(e.target.checked)}
              className="mt-0.5"
            />
            I confirm I&apos;m the sole rights holder of this work (or have
            consent from all co-authors), and it contains no confidential
            client or institutional material.
          </label>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full rounded-sm bg-stake px-4 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Submit for review
        </button>
      </form>
    </div>
  );
}
