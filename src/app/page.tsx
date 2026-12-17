import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  Check,
  ChevronRight,
  FileSpreadsheet,
  MessageSquareText,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import {
  ActionLink,
  functionalIconClassName,
  functionalIconStrokeWidth,
  publicBrandHomeLinkClassName,
} from "@/components/design-system";
import { LandingNavigation } from "@/components/landing-navigation";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { ReviewQueuePreview } from "@/components/review-queue-preview";
import { StatusChip } from "@/components/status-chip";
import { getPublicAppUrl } from "@/lib/env";

const workflowSteps = [
  {
    icon: MessageSquareText,
    title: "Client sends on WhatsApp",
    body: "Invoices, bills and photos arrive on the number your clients already use. Every message stays preserved as the source record.",
    handoff: "Source record saved",
  },
  {
    icon: ScanLine,
    title: "AI prepares a draft",
    body: "Fields are extracted with confidence scores and warnings. Nothing reaches your accounting books automatically.",
    handoff: "Draft & risk flags",
  },
  {
    icon: BookOpenCheck,
    title: "Your team reviews",
    body: "A reviewer confirms amounts, party, GSTIN and ledger mapping alongside the original attachment before approval.",
    handoff: "Named CA sign-off",
  },
  {
    icon: FileSpreadsheet,
    title: "Records stay export-ready",
    body: "Approval creates a reviewed ledger entry, audit history and export-ready GST summary data.",
    handoff: "Audit trail & export",
  },
];

const featureItems = [
  {
    icon: MessageSquareText,
    tag: "Intake",
    title: "WhatsApp intake inbox",
    body: "Unmatched senders, failed downloads and duplicates surface in one triage queue.",
  },
  {
    icon: Sparkles,
    tag: "Extraction",
    title: "Reviewable extraction",
    body: "Each AI draft keeps record-level confidence, risk flags and source evidence so reviewers can verify before approval.",
  },
  {
    icon: ShieldCheck,
    tag: "Approvals",
    title: "Approval is the path to books",
    body: "Drafts never reach the ledger without a named approver and traceable action.",
  },
  {
    icon: BadgeCheck,
    tag: "GST prep",
    title: "GST readiness by period",
    body: "Blocked periods show pending reviews, mismatches and missing documents before reporting.",
  },
  {
    icon: Users,
    tag: "Permissions",
    title: "Roles built for firms",
    body: "Owner, admin, staff and viewer permissions map to how CA practices delegate work.",
  },
  {
    icon: FileSpreadsheet,
    tag: "Exports",
    title: "Exports without surprises",
    body: "Transaction CSVs, GST summaries and PDF packs generate from approved data only.",
  },
];

const faqItems = [
  {
    question: "Does the AI post entries by itself?",
    answer:
      "No. Extraction prepares a draft. A person with review permission must approve before a ledger entry exists.",
  },
  {
    question: "What happens to the original WhatsApp document?",
    answer:
      "The message and its attachment stay linked to the draft, reviewed transaction and audit trail.",
  },
  {
    question: "How does GST readiness work?",
    answer:
      "KhataOne prepares GST summaries and readiness indicators from reviewed records. Direct filing stays outside v1 until a verified provider integration exists.",
  },
  {
    question: "Can this fit an existing CA workflow?",
    answer:
      "Yes. The setup conversation maps your intake, review roles, ledger habits and export requirements before automation enters the workflow.",
  },
];

const proofPoints = [
  ["WhatsApp", "Client document intake"],
  ["CA review", "Required before ledger"],
  ["GST", "Summary and export prep"],
] as const;

const trustItems: {
  icon: LucideIcon;
  title: string;
  body: string;
  scopeBadge?: string;
}[] = [
  {
    icon: MessageSquareText,
    title: "Source provenance",
    body: "Original WhatsApp messages stay linked to document records.",
  },
  {
    icon: ScanLine,
    title: "Draft-first AI boundary",
    body: "AI output remains a draft with confidence and risk context.",
  },
  {
    icon: ShieldCheck,
    title: "Audit traceability",
    body: "Approvals and edits are traceable to reviewer action.",
  },
  {
    icon: BadgeCheck,
    title: "Controlled GST output",
    body: "GST summaries are prepared from reviewed records, not direct filing.",
    scopeBadge: "v1 scope",
  },
];

const demoCallSteps = [
  ["01", "Intake check", "Review how clients send bills on WhatsApp today"],
  ["02", "Review rules", "Set confidence thresholds and approval roles"],
  ["03", "Export mapping", "Align monthly/quarterly GST summary outputs"],
] as const;

const siteUrl = getPublicAppUrl();

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "KhataOne",
      url: siteUrl,
      logo: `${siteUrl}/favicon.png`,
    },
    {
      "@type": "SoftwareApplication",
      name: "KhataOne",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "WhatsApp-first AI-assisted bookkeeping intake, CA review, GST summary, and export workflow for Indian CA firms.",
      url: siteUrl,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

function LandingHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-khata-border/80 bg-khata-surface/90 backdrop-blur-md shadow-[0_1px_3px_rgba(31,42,36,0.03)]">
      <LandingNavigation />
    </header>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="k-eyebrow text-khata-green">{children}</p>;
}

function WorkflowStepCard({
  icon: Icon,
  title,
  body,
  handoff,
  index,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  handoff: string;
  index: number;
}) {
  return (
    <li className="relative flex flex-col rounded-xl border border-khata-border bg-khata-paperMuted/45 p-5 transition-colors hover:border-khata-green/35 hover:bg-khata-surface">
      <div className="flex items-center justify-between gap-3">
        <span className="num inline-flex size-8 items-center justify-center rounded-full bg-khata-green text-xs font-semibold text-primary-foreground shadow-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="inline-flex size-9 items-center justify-center rounded-lg border border-khata-border bg-khata-surface text-khata-green">
          <Icon
            className={functionalIconClassName}
            strokeWidth={functionalIconStrokeWidth}
            aria-hidden="true"
          />
        </span>
      </div>
      <h3 className="mt-5 text-sm font-semibold text-khata-ink">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-khata-muted">{body}</p>
      <div className="mt-4 border-t border-khata-border/80 pt-3">
        <span className="num inline-flex items-center gap-1.5 text-[11px] font-semibold text-khata-green">
          <span className="size-1.5 rounded-full bg-khata-green" aria-hidden="true" />
          {handoff}
        </span>
      </div>
    </li>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-b border-khata-border last:border-b-0">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-khata-ink transition-colors hover:text-khata-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khata-green">
        {question}
        <ChevronRight
          className={`shrink-0 text-khata-muted transition-transform duration-150 group-open:rotate-90 group-open:text-khata-green ${functionalIconClassName}`}
          strokeWidth={functionalIconStrokeWidth}
          aria-hidden="true"
        />
      </summary>
      <p className="pb-5 text-sm leading-6 text-khata-muted">{answer}</p>
    </details>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-khata-paper text-khata-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-khata-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-khata-green focus:shadow-md"
      >
        Skip to content
      </a>
      <LandingHeader />

      <main id="main-content">
        <section className="k-hero border-b border-khata-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-12 lg:py-24">
            <div>
              <StatusChip tone="brand">Built for CA firms</StatusChip>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-normal text-khata-ink sm:text-5xl lg:text-[3.35rem]">
                Bookkeeping that starts where your clients already are:{" "}
                <span className="text-khata-green">WhatsApp</span>
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-khata-muted">
                KhataOne collects client documents on WhatsApp, prepares AI
                drafts your team can verify, and keeps GST-period work traceable
                from message to ledger entry.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ActionLink
                  href="#demo"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Book a demo
                  <ArrowRight
                    className={functionalIconClassName}
                    strokeWidth={functionalIconStrokeWidth}
                    aria-hidden="true"
                  />
                </ActionLink>
                <ActionLink
                  href="#how"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  See how it works
                </ActionLink>
              </div>

              <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-khata-border pt-6 sm:grid-cols-3 sm:gap-6">
                {proofPoints.map(([value, label]) => (
                  <div key={label} className="flex items-baseline justify-between sm:block">
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-sm font-semibold text-khata-green sm:text-base">
                      {value}
                    </dd>
                    <p className="text-xs leading-5 text-khata-muted sm:mt-1">
                      {label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>

            <ReviewQueuePreview sampleLabel="Illustrative sample" />
          </div>
        </section>

        <section id="how" className="border-b border-khata-border bg-khata-surface">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel>Four-step workflow</SectionLabel>
                <h2 className="mt-2 text-3xl font-semibold tracking-normal text-khata-ink">
                  How KhataOne works
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-khata-muted">
                One straight line from a client message to books your firm can
                defend in an audit.
              </p>
            </div>

            <div className="relative mt-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-10 right-10 top-9 hidden h-px bg-khata-border lg:block"
              />
              <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {workflowSteps.map((step, index) => (
                  <WorkflowStepCard key={step.title} {...step} index={index} />
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="features" className="border-b border-khata-border bg-khata-paper">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel>CA workflow</SectionLabel>
                <h2 className="mt-2 text-3xl font-semibold tracking-normal text-khata-ink">
                  Built for how CA firms work
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-khata-muted">
                Structured intake, draft verification, role delegation and period
                exports in one review surface.
              </p>
            </div>

            <div className="mt-10 grid overflow-hidden rounded-2xl border border-khata-border bg-khata-surface shadow-[var(--elev-1)] md:grid-cols-2 lg:grid-cols-3">
              {featureItems.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className={`flex flex-col justify-between p-6 transition-colors hover:bg-khata-paperMuted/35 ${
                      index > 0 ? "border-t border-khata-border" : ""
                    } ${index === 1 ? "md:border-t-0" : ""} ${
                      index === 2 ? "lg:border-t-0" : ""
                    } ${index % 2 === 1 ? "md:border-l" : ""} ${
                      index % 3 !== 0 ? "lg:border-l" : "lg:border-l-0"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="k-eyebrow text-khata-green">
                          {feature.tag}
                        </span>
                        <Icon
                          className={`text-khata-muted ${functionalIconClassName}`}
                          strokeWidth={functionalIconStrokeWidth}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 text-[15px] font-semibold text-khata-ink">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-khata-muted">
                        {feature.body}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-khata-border bg-khata-surface">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
              <div className="space-y-6">
                <div>
                  <SectionLabel>Trust and control</SectionLabel>
                  <h2 className="mt-2 text-3xl font-semibold tracking-normal text-khata-ink">
                    Built for CA-controlled financial workflows.
                  </h2>
                  <p className="mt-4 text-[15px] leading-7 text-khata-muted">
                    KhataOne speeds intake and review without turning AI output
                    into accounting truth. Source records, draft extraction,
                    reviewer decisions and exports stay connected.
                  </p>
                </div>

                <div className="rounded-xl border border-khata-green/25 bg-khata-green/[0.04] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-khata-green">
                    <ShieldCheck
                      className={functionalIconClassName}
                      strokeWidth={functionalIconStrokeWidth}
                      aria-hidden="true"
                    />
                    <span>Human approval gate</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-khata-ink">
                    Every extracted invoice remains isolated as a review draft
                    until a firm reviewer approves or edits the entry.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {trustItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-khata-border bg-khata-paperMuted/35 p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex size-8 items-center justify-center rounded-md border border-khata-border bg-khata-surface text-khata-green">
                          <Icon
                            className={functionalIconClassName}
                            strokeWidth={functionalIconStrokeWidth}
                            aria-hidden="true"
                          />
                        </span>
                        {item.scopeBadge && (
                          <StatusChip tone="warning">{item.scopeBadge}</StatusChip>
                        )}
                      </div>
                      <h3 className="mt-4 text-sm font-semibold text-khata-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-khata-muted">
                        {item.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="border-b border-khata-border bg-khata-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <SectionLabel>Demo setup</SectionLabel>
              <h2 className="mt-2 max-w-xl text-3xl font-semibold tracking-normal text-khata-ink">
                Map the workflow your CA firm already runs.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-khata-muted">
                Share your client intake, review rules, GST cadence and export
                needs. The first conversation shapes automation around your
                current practice.
              </p>

              <div className="mt-6 grid gap-2.5 text-sm text-khata-ink">
                {[
                  "Review current document intake",
                  "Map extraction and approval rules",
                  "Plan GST summaries and export files",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <Check
                      className={`shrink-0 text-khata-green ${functionalIconClassName}`}
                      strokeWidth={functionalIconStrokeWidth}
                      aria-hidden="true"
                    />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-khata-border bg-khata-surface p-5 shadow-[var(--elev-1)]">
                <p className="k-eyebrow text-khata-muted">Walkthrough outline</p>
                <ol className="mt-4 space-y-3">
                  {demoCallSteps.map(([step, heading, detail]) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="num mt-0.5 text-xs font-semibold text-khata-green">
                        {step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-khata-ink">
                          {heading}
                        </p>
                        <p className="text-xs leading-5 text-khata-muted">
                          {detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <LeadCaptureForm />
          </div>
        </section>

        <section id="faq" className="border-b border-khata-border bg-khata-paperMuted">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <div>
              <SectionLabel>Common questions</SectionLabel>
              <h2 className="mt-2 text-3xl font-semibold tracking-normal text-khata-ink">
                Frequently asked
              </h2>
              <p className="mt-3 text-sm leading-6 text-khata-muted">
                Clear guardrails on AI extraction, document ownership, and GST
                preparation scope.
              </p>
              <div className="mt-6">
                <ActionLink href="/contact" variant="outline" size="md">
                  Ask about your firm setup
                  <ArrowRight
                    className={functionalIconClassName}
                    strokeWidth={functionalIconStrokeWidth}
                    aria-hidden="true"
                  />
                </ActionLink>
              </div>
            </div>

            <div className="rounded-2xl border border-khata-border bg-khata-surface px-6 shadow-[var(--elev-1)]">
              {faqItems.map((faq) => (
                <FAQItem key={faq.question} {...faq} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6">
          <div className="k-brand-gradient mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-2xl px-6 py-10 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-12">
            <div>
              <h2 className="text-2xl font-semibold tracking-normal">
                Bring intake, review and reporting into one controlled workflow.
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Start with a guided workflow review before automation changes
                accounting records.
              </p>
            </div>
            <ActionLink
              href="#demo"
              variant="secondary"
              size="lg"
              className="w-full shrink-0 sm:w-auto"
            >
              Book a demo
              <ArrowRight
                className={functionalIconClassName}
                strokeWidth={functionalIconStrokeWidth}
                aria-hidden="true"
              />
            </ActionLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-khata-border bg-khata-surface text-khata-muted">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <Link
                href="/"
                aria-label="KhataOne home"
                className={publicBrandHomeLinkClassName}
              >
                <BrandLogo />
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-khata-muted">
                WhatsApp-first AI bookkeeping intake, draft extraction, and GST
                preparation workflow built specifically for Indian CA firms.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-khata-muted">
                <span className="num inline-flex items-center gap-1.5 rounded-md border border-khata-border bg-khata-paper px-2.5 py-1 text-[11px] font-medium text-khata-ink">
                  <span className="size-1.5 rounded-full bg-khata-green" />
                  GST prep only
                </span>
                <span className="num inline-flex items-center gap-1.5 rounded-md border border-khata-border bg-khata-paper px-2.5 py-1 text-[11px] font-medium text-khata-ink">
                  CA controlled
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div className="space-y-3">
                <p className="k-eyebrow text-khata-ink">Product</p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="#how"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      How it works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#features"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#demo"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Book a demo
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <p className="k-eyebrow text-khata-ink">Workspace</p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      href="/login"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Firm sign in
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/signup"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Create account
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/forgot-password"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Reset password
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 space-y-3 sm:col-span-1">
                <p className="k-eyebrow text-khata-ink">Trust & Legal</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm sm:block sm:space-y-2">
                  <li>
                    <Link
                      href="/privacy"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Terms of service
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="inline-flex min-h-10 items-center rounded-md transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:min-h-0"
                    >
                      Contact us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-khata-border pt-6 text-xs text-khata-muted sm:flex-row">
            <p>&copy; {new Date().getFullYear()} KhataOne. All rights reserved.</p>
            <p className="text-center sm:text-right">
              Designed for professional CA firms & accounting teams in India.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
