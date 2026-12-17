import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, FileDown, Inbox, ShieldCheck, type LucideIcon } from "lucide-react";
import { Suspense } from "react";
import {
  ActionLink,
  DataTable,
  EmptyState,
  IconBadge,
  PageBody,
  PageHeader,
  PaginationControls,
  QueryError,
  RecordCount,
  SectionCard,
  SetupRequired,
  TableToolbar,
  TableSkeleton,
  TextLink,
  tableActionCellClass,
  tableActionHeadCellClass,
  tableCellClass,
  tableHeadCellClass,
  tableHeaderClass,
  tableNumericTextClass,
  tableNumericCellClass,
  tableNumericHeadCellClass,
  tablePrimaryTextClass,
  tableRowClass,
} from "@/components/design-system";
import { StatusChip } from "@/components/status-chip";
import {
  attentionToneForCount,
  countHint,
  countOrUnavailable,
  displayCount,
  formatNullablePercent,
} from "@/lib/availability";
import { hasSupabaseConfig } from "@/lib/env";
import { formatDisplayDate } from "@/lib/format";
import { dashboardPageSize, normalizePage } from "@/lib/dashboard-query";
import { getFirmContext, type FirmContext } from "@/lib/firms";
import { withServerTiming } from "@/lib/request-performance";

export const dynamic = "force-dynamic";

function formatCurrency(value: number | null) {
  if (value === null || value === undefined) {
    return "Not provided";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

function statusTone(status: string) {
  switch (status) {
    case "draft":
      return "info";
    case "needs_review":
    case "duplicate":
      return "warning";
    case "approved":
    case "ready":
      return "success";
    case "failed":
    case "rejected":
      return "danger";
    default:
      return "neutral";
  }
}

function openCountLabel(value: number | null) {
  return value === null ? "Unavailable" : `${value} Open`;
}

export default async function DashboardPage({ searchParams }: {
  searchParams: Promise<{ review_page?: string }>;
}) {
  const filters = await searchParams;
  const reviewPage = normalizePage(filters.review_page);
  if (!hasSupabaseConfig()) {
    return (
      <SetupRequired message="Connect Supabase environment variables before opening the protected CA operations workspace." />
    );
  }

  const context = await getFirmContext();

  if (!context) {
    return null;
  }

  const counts = getOverviewCounts(context);
  const reviewItems = getReviewSnapshot(context, reviewPage);

  return (
    <div className="dashboard-overview">
      <PageHeader
        title="Overview"
        actions={
          <ActionLink href="/dashboard/review-queue" variant="primary" size="sm">
            Review queue <ArrowRight className="size-[15px]" aria-hidden="true" />
          </ActionLink>
        }
      />

      <PageBody>
        <Suspense fallback={<OverviewSummarySkeleton />}>
          <OverviewSummary counts={counts} />
        </Suspense>
        <Suspense fallback={
          <SectionCard title="Review queue snapshot" bodyClassName="p-0">
            <TableSkeleton rows={dashboardPageSize} cols={9} />
          </SectionCard>
        }>
          <ReviewSnapshot result={reviewItems} page={reviewPage} searchParams={filters} />
        </Suspense>
      </PageBody>
    </div>
  );
}

function getOverviewCounts(context: FirmContext) {
  const { firm, supabase } = context;
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const pendingReviewPromise = supabase
    .from("transactions")
    .select("id", { count: "exact", head: true })
    .eq("firm_id", firm.id)
    .in("status", ["draft", "needs_review", "duplicate"]);
  const gstReadyPromise = supabase
    .from("gst_periods")
    .select("id", { count: "exact", head: true })
    .eq("firm_id", firm.id)
    .eq("status", "ready");
  const gstBlockedPromise = supabase
    .from("gst_periods")
    .select("id", { count: "exact", head: true })
    .eq("firm_id", firm.id)
    .in("status", ["missing_documents", "needs_review"]);
  const intakeAttentionPromise = supabase
    .from("whatsapp_messages")
    .select("id", { count: "exact", head: true })
    .eq("firm_id", firm.id)
    .in("processing_status", ["received", "unmatched", "failed", "media_failed"]);
  const exportsAttentionPromise = supabase
    .from("exports")
    .select("id", { count: "exact", head: true })
    .eq("firm_id", firm.id)
    .in("status", ["queued", "processing", "failed"]);
  const exportsThisMonthPromise = supabase
    .from("exports")
    .select("id", { count: "exact", head: true })
    .eq("firm_id", firm.id)
    .eq("status", "completed")
    .gte("created_at", monthStart.toISOString());
  return Promise.all([
    withServerTiming("dashboard.pending_review_count", () => pendingReviewPromise),
    withServerTiming("dashboard.gst_ready_count", () => gstReadyPromise),
    withServerTiming("dashboard.gst_blocked_count", () => gstBlockedPromise),
    withServerTiming("dashboard.intake_count", () => intakeAttentionPromise),
    withServerTiming("dashboard.exports_attention_count", () => exportsAttentionPromise),
    withServerTiming("dashboard.exports_month_count", () => exportsThisMonthPromise),
  ].map((query) => query.catch(() => ({
    count: null,
    error: { message: "Count unavailable" },
  }))));
}

function getReviewSnapshot(context: FirmContext, page: number) {
  const { firm, supabase } = context;
  const rangeFrom = (page - 1) * dashboardPageSize;
  const reviewItemsPromise = supabase
    .from("transactions")
    .select(
      "id, transaction_type, status, party_name, invoice_number, total_amount, confidence_score, transaction_date, created_at, clients(business_name)",
    )
    .eq("firm_id", firm.id)
    .in("status", ["draft", "needs_review", "duplicate"])
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(rangeFrom, rangeFrom + dashboardPageSize);

  return withServerTiming("dashboard.review_snapshot", () => reviewItemsPromise);
}

async function OverviewSummary({ counts }: { counts: ReturnType<typeof getOverviewCounts> }) {
  const [
    pendingReview, gstReady, gstBlocked, intakeAttention, exportsAttention, exportsThisMonth,
  ] = await counts;
  const pendingReviewCount = countOrUnavailable(pendingReview);
  const gstReadyCount = countOrUnavailable(gstReady);
  const gstBlockedCount = countOrUnavailable(gstBlocked);
  const intakeAttentionCount = countOrUnavailable(intakeAttention);
  const exportsAttentionCount = countOrUnavailable(exportsAttention);
  const exportsThisMonthCount = countOrUnavailable(exportsThisMonth);
  const hasUnavailableOverviewCount = [
    pendingReviewCount,
    gstReadyCount,
    gstBlockedCount,
    intakeAttentionCount,
    exportsAttentionCount,
    exportsThisMonthCount,
  ].some((value) => value === null);
  const priorityItems = [
    {
      label: "Review extracted transactions",
      icon: ClipboardList,
      count: pendingReviewCount,
      href: "/dashboard/review-queue",
      tone: attentionToneForCount(pendingReviewCount),
      description: "Drafts, review requests, and possible duplicates.",
      actionLabel: "Review transactions",
    },
    {
      label: "Triage WhatsApp intake",
      icon: Inbox,
      count: intakeAttentionCount,
      href: "/dashboard/inbox",
      tone: attentionToneForCount(intakeAttentionCount),
      description: "New, unmatched, or failed messages.",
      actionLabel: "Open WhatsApp inbox",
    },
    {
      label: "Resolve GST blockers",
      icon: ShieldCheck,
      count: gstBlockedCount,
      href: "/dashboard/gst-summary",
      tone: attentionToneForCount(gstBlockedCount),
      description: "Missing documents, mismatches, or pending review.",
      actionLabel: "View GST periods",
    },
    {
      label: "Check export jobs",
      icon: FileDown,
      count: exportsAttentionCount,
      href: "/dashboard/exports",
      tone: attentionToneForCount(exportsAttentionCount),
      description: "Queued, processing, or failed jobs.",
      actionLabel: "View export jobs",
    },
  ];

  return (
    <>
      {hasUnavailableOverviewCount && (
        <QueryError message="One or more overview counts could not be loaded. Refresh to retry." />
      )}

      <div className={overviewMetricsClass}>
        <OverviewMetric
          label="Pending review"
          value={displayCount(pendingReviewCount)}
          hint={countHint(pendingReviewCount, "Awaiting a CA decision")}
          href="/dashboard/review-queue"
          icon={ClipboardList}
          tone="brand"
        />
        <OverviewMetric
          label="WhatsApp intake"
          value={displayCount(intakeAttentionCount)}
          hint={countHint(intakeAttentionCount, "Messages needing attention")}
          href="/dashboard/inbox"
          icon={Inbox}
          tone="info"
        />
        <OverviewMetric
          label="GST periods ready"
          value={displayCount(gstReadyCount)}
          hint={countHint(gstReadyCount, gstBlockedCount === null
            ? "Blocked period count unavailable"
            : `${gstBlockedCount} blocked or awaiting review`)}
          href="/dashboard/gst-summary"
          icon={ShieldCheck}
        />
        <OverviewMetric
          label="Exports this month"
          value={displayCount(exportsThisMonthCount)}
          hint={countHint(exportsThisMonthCount, "Completed export jobs")}
          href="/dashboard/exports"
          icon={FileDown}
        />
      </div>

      <SectionCard title="Priority worklist" bodyClassName="p-0">
        <ul className="divide-y divide-khata-border">
          {priorityItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href as Route}
                aria-label={`${item.actionLabel}, ${openCountLabel(item.count)}`}
                className="grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 py-1.5 hover:bg-khata-paperMuted/50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-khata-green md:grid-cols-[auto_minmax(0,1fr)_auto_minmax(8.5rem,auto)] md:px-4"
              >
                <item.icon className="size-[15px] shrink-0 text-khata-muted" strokeWidth={1.8} aria-hidden="true" />
                <div className="grid min-w-0 gap-0.5 xl:grid-cols-[12.75rem_minmax(0,1fr)] xl:items-baseline xl:gap-2">
                  <span className="text-[13px] font-bold">{item.label}</span>
                  <span className="text-xs text-khata-muted">{item.description}</span>
                </div>
                <StatusChip tone={item.tone}>{openCountLabel(item.count)}</StatusChip>
                <span className="hidden items-center justify-end gap-1.5 text-right text-xs font-semibold text-khata-green md:flex">
                  {item.actionLabel}
                  <ArrowRight className="size-[13px] shrink-0" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </SectionCard>
    </>
  );
}

async function ReviewSnapshot({ result, page, searchParams }: {
  result: ReturnType<typeof getReviewSnapshot>;
  page: number;
  searchParams: { review_page?: string };
}) {
  const { data: reviewItems, error: reviewItemsError } = await result;
  const pageItems = reviewItems?.slice(0, dashboardPageSize);
  return (
    <SectionCard className="review-snapshot" bodyClassName="p-0">
      <TableToolbar
        title="Review queue snapshot"
        meta={
          <RecordCount value={pageItems?.length ?? 0} label="shown" />
        }
      />
      {reviewItemsError && (
        <QueryError message={reviewItemsError.message} />
      )}

      {!reviewItemsError && (!pageItems || pageItems.length === 0) && (
        <>
        <EmptyState
          title={page > 1 ? "No review items on this page" : "No review items pending"}
          message={page > 1 ? "Go back to an earlier page." : "New WhatsApp documents and draft extractions will appear here when they need a reviewer decision."}
          action={
            <ActionLink href="/dashboard/inbox">
              Open inbox
            </ActionLink>
          }
        />
        {page > 1 && <PaginationControls basePath="/dashboard" pageKey="review_page" page={page} hasNext={false} searchParams={searchParams} label="review records" />}
        </>
      )}

      {!reviewItemsError && pageItems && pageItems.length > 0 && (
      <>
      <ul className="review-snapshot-cards divide-y divide-khata-border" aria-label="Latest review queue records">
        {pageItems.map((item) => {
          const client = Array.isArray(item.clients) ? item.clients[0] : item.clients;
          const recordLabel = item.invoice_number ?? item.party_name ?? "transaction";
          return (
            <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2 gap-y-1 px-3 py-2.5">
              <span className="min-w-0 break-words text-[13px] font-bold">{client?.business_name ?? "Unknown client"}</span>
              <span className="num text-right text-xs font-bold">{formatCurrency(item.total_amount)}</span>
              <div className="min-w-0 text-xs text-khata-muted">
                <span className="num break-words">{item.invoice_number ?? "Invoice not provided"}</span>
                <span className="block break-words">{item.party_name ?? "Party not provided"}</span>
                <span className="capitalize">{item.transaction_type}</span>
                <span className="block">{formatDisplayDate(item.transaction_date)}</span>
              </div>
              <div className="justify-self-end">
                <StatusChip tone={statusTone(item.status)}>{item.status.replaceAll("_", " ")}</StatusChip>
              </div>
              <span className="num self-center text-xs text-khata-muted">
                Confidence · {formatNullablePercent(item.confidence_score)}
              </span>
              <TextLink href={`/dashboard/review-queue/${item.id}`} aria-label={`Review ${recordLabel}`} className="justify-self-end">
                Review <ArrowRight className="size-[13px]" aria-hidden="true" />
              </TextLink>
            </li>
          );
        })}
      </ul>
      <div className="review-snapshot-table">
      <DataTable minWidth={720} ariaLabel="Latest review queue records">
        <thead className={tableHeaderClass}>
          <tr>
            <th className={tableHeadCellClass}>Client</th>
            <th className={tableHeadCellClass}>Party</th>
            <th className={tableHeadCellClass}>Invoice</th>
            <th className={tableHeadCellClass}>Date</th>
            <th className={tableHeadCellClass}>Type</th>
            <th className={tableHeadCellClass}>Status</th>
            <th className={tableNumericHeadCellClass}>Confidence</th>
            <th className={tableNumericHeadCellClass}>Amount</th>
            <th className={tableActionHeadCellClass}>Action</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.map((item) => {
            const client = Array.isArray(item.clients)
              ? item.clients[0]
              : item.clients;

            return (
            <tr key={item.id} className={tableRowClass}>
              <td className={`${tableCellClass} ${tablePrimaryTextClass}`}>
                {client?.business_name ?? "Unknown client"}
              </td>
              <td className={tableCellClass}>
                {item.party_name ?? "Not provided"}
              </td>
              <td className={`${tableCellClass} ${tableNumericTextClass} min-w-[5.25rem] max-w-40 break-words`}>
                {item.invoice_number ?? "Not provided"}
              </td>
              <td className={`${tableCellClass} whitespace-nowrap`}>{formatDisplayDate(item.transaction_date)}</td>
              <td className={`${tableCellClass} capitalize`}>
                {item.transaction_type}
              </td>
              <td className={tableCellClass}>
                <StatusChip tone={statusTone(item.status)}>
                  {item.status.replaceAll("_", " ")}
                </StatusChip>
              </td>
              <td className={tableNumericCellClass}>
                {formatNullablePercent(item.confidence_score)}
              </td>
              <td className={tableNumericCellClass}>
                {formatCurrency(item.total_amount)}
              </td>
              <td className={tableActionCellClass}>
                <TextLink
                  href={`/dashboard/review-queue/${item.id}`}
                  aria-label={`Review ${item.invoice_number ?? item.party_name ?? "transaction"}`}
                >
                  Review
                </TextLink>
              </td>
            </tr>
            );
          })}
        </tbody>
      </DataTable>
      </div>
      <PaginationControls basePath="/dashboard" pageKey="review_page" page={page} hasNext={(reviewItems?.length ?? 0) > dashboardPageSize} searchParams={searchParams} label="review records" />
      </>
      )}
    </SectionCard>
  );
}

const overviewMetricsClass = "grid grid-cols-2 overflow-hidden rounded-[10px] border border-khata-border bg-khata-surface lg:grid-cols-4";
const overviewMetricClass = "min-w-0 border-b border-r border-khata-border px-3 py-2.5 [&:nth-child(2n)]:border-r-0 [&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:[&:nth-child(2)]:border-r";

function OverviewMetric({ label, value, hint, href, icon, tone = "neutral" }: {
  label: string;
  value: React.ReactNode;
  hint: string;
  href: Route;
  icon: LucideIcon;
  tone?: "neutral" | "brand" | "info";
}) {
  return (
    <Link
      href={href}
      className={`${overviewMetricClass} block hover:bg-khata-paperMuted/60 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-khata-green ${tone === "brand" ? "bg-khata-green/10" : ""}`}
    >
      <span className="flex min-h-6 items-center justify-between gap-1.5 text-xs font-semibold">
        {label}
        <IconBadge icon={icon} tone={tone} className="hidden size-6 rounded-md min-[375px]:inline-flex" />
      </span>
      <span className="num mt-1 block break-words text-[1.625rem] font-bold leading-tight">{value}</span>
      <span className="mt-0.5 block text-xs text-khata-muted">{hint}</span>
    </Link>
  );
}

function OverviewSummarySkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading overview counts">
      <div className={overviewMetricsClass}>
        {["Pending review", "WhatsApp intake", "GST periods ready", "Exports this month"].map((label) => (
          <div key={label} className={overviewMetricClass}>
            <p className="min-h-6 text-xs font-semibold">{label}</p>
            <span className="my-1 block h-8 w-12 animate-pulse rounded bg-khata-paperMuted motion-reduce:animate-none" />
            <p className="text-xs text-khata-muted">Loading count…</p>
          </div>
        ))}
      </div>
      <SectionCard title="Priority worklist" bodyClassName="p-0">
        <TableSkeleton rows={4} cols={3} />
      </SectionCard>
    </div>
  );
}
