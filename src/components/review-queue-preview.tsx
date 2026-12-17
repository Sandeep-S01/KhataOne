"use client";

import { useState } from "react";
import { FileCheck2, MessageSquareText, ScanLine } from "lucide-react";

import {
  functionalIconClassName,
  functionalIconStrokeWidth,
} from "@/components/design-system";
import { StatusChip } from "@/components/status-chip";

type QueueTone = "warning" | "danger" | "success";

export interface ReviewSampleRow {
  name: string;
  ref: string;
  amount: string;
  label: string;
  tone: QueueTone;
  sourceChannel: string;
  draftDetail: string;
  gateNote: string;
}

const sampleRows: ReviewSampleRow[] = [
  {
    name: "ABC Traders",
    ref: "INV-2291",
    amount: "Rs. 1,18,000",
    label: "Review recommended",
    tone: "warning",
    sourceChannel: "WhatsApp PDF · GST tax invoice",
    draftDetail: "Sales · Output IGST 18% · Record confidence 92%",
    gateNote: "Verify party GSTIN before ledger approval",
  },
  {
    name: "Kaveri Foods",
    ref: "PUR-8842",
    amount: "Rs. 46,340",
    label: "High risk",
    tone: "danger",
    sourceChannel: "WhatsApp photo · Handwritten bill",
    draftDetail: "Purchase · Tax total mismatch · Confidence 64%",
    gateNote: "Flagged for CA amount and HSN verification",
  },
  {
    name: "Saanvi Textiles",
    ref: "INV-1180",
    amount: "Rs. 92,500",
    label: "Low risk",
    tone: "success",
    sourceChannel: "WhatsApp PDF · B2B invoice",
    draftDetail: "Sales · CGST + SGST 12% · Confidence 96%",
    gateNote: "Ready for one-step reviewer sign-off",
  },
  {
    name: "Deccan Auto Spares",
    ref: "EXP-0442",
    amount: "Rs. 15,340",
    label: "Review recommended",
    tone: "warning",
    sourceChannel: "WhatsApp image · Workshop receipt",
    draftDetail: "Repairs expense · Possible duplicate ref · Confidence 84%",
    gateNote: "Compare against prior period before posting",
  },
];

export function ReviewQueuePreview({
  sampleLabel,
}: {
  sampleLabel: string;
}) {
  const [selectedRef, setSelectedRef] = useState<string>(sampleRows[0].ref);
  const selected =
    sampleRows.find((row) => row.ref === selectedRef) ?? sampleRows[0];

  return (
    <div className="k-card k-elevated overflow-hidden bg-khata-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-khata-border bg-khata-paperMuted/50 px-5 py-3.5">
        <div>
          <p className="k-eyebrow text-khata-muted">{sampleLabel}</p>
          <h2 className="mt-0.5 text-sm font-semibold text-khata-ink">
            Review queue
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-[11px] font-medium text-khata-muted sm:inline">
            Select row to inspect trace
          </span>
          <StatusChip tone="warning">7 awaiting review</StatusChip>
        </div>
      </div>

      <ul className="divide-y divide-khata-border" aria-label="Sample review items">
        {sampleRows.map((row) => {
          const isSelected = row.ref === selected.ref;
          return (
            <li key={row.ref}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedRef(row.ref)}
                className={`grid w-full gap-2 border-l-2 px-5 py-3.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-khata-green sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-3 ${
                  isSelected
                    ? "border-l-khata-green bg-khata-green/[0.04]"
                    : "border-l-transparent hover:bg-khata-paperMuted/60"
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-khata-ink">
                    {row.name}
                  </p>
                  <p className="num text-xs text-khata-muted">{row.ref}</p>
                </div>
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 sm:min-w-fit sm:justify-end sm:gap-3">
                  <span className="num text-sm font-semibold text-khata-ink">
                    {row.amount}
                  </span>
                  <StatusChip tone={row.tone}>{row.label}</StatusChip>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        aria-live="polite"
        className="border-t border-khata-border bg-khata-paperMuted/80 px-5 py-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="k-eyebrow text-khata-green">
            Provenance trace · {selected.ref}
          </span>
          <span className="num text-[11px] font-medium text-khata-muted">
            {selected.name}
          </span>
        </div>
        <dl className="mt-2.5 grid gap-2 text-xs text-khata-muted">
          <div className="flex items-start gap-2">
            <MessageSquareText
              className={`mt-0.5 shrink-0 text-khata-green ${functionalIconClassName}`}
              strokeWidth={functionalIconStrokeWidth}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="sr-only">Source document</dt>
              <dd className="text-khata-ink">{selected.sourceChannel}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <ScanLine
              className={`mt-0.5 shrink-0 text-khata-green ${functionalIconClassName}`}
              strokeWidth={functionalIconStrokeWidth}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="sr-only">AI draft</dt>
              <dd className="num text-khata-muted">{selected.draftDetail}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <FileCheck2
              className={`mt-0.5 shrink-0 text-khata-green ${functionalIconClassName}`}
              strokeWidth={functionalIconStrokeWidth}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="sr-only">Reviewer gate</dt>
              <dd className="text-khata-muted">{selected.gateNote}</dd>
            </div>
          </div>
        </dl>
      </div>
    </div>
  );
}
