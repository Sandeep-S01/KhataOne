import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

function read(path) {
  return readFileSync(path, "utf8");
}

const designSystem = read("src/components/design-system.tsx");
const globalStyles = read("src/app/globals.css");
const formatSource = read("src/lib/format.ts");
const overview = read("src/app/(dashboard)/dashboard/page.tsx");
const reviewQueue = read("src/app/(dashboard)/dashboard/review-queue/page.tsx");
const inbox = read("src/app/(dashboard)/dashboard/inbox/page.tsx");
const clientsPage = read("src/app/(dashboard)/dashboard/clients/page.tsx");
const clientDetail = read("src/app/(dashboard)/dashboard/clients/[clientId]/page.tsx");
const ledger = read("src/app/(dashboard)/dashboard/ledger/page.tsx");
const ledgerDetail = read("src/app/(dashboard)/dashboard/ledger/[entryId]/page.tsx");
const operations = read("src/app/(dashboard)/dashboard/operations/page.tsx");
const auditLogs = read("src/app/(dashboard)/dashboard/audit-logs/page.tsx");
const gstSummary = read("src/app/(dashboard)/dashboard/gst-summary/page.tsx");
const gstPeriodDetail = read("src/app/(dashboard)/dashboard/gst-summary/[periodId]/page.tsx");
const reports = read("src/app/(dashboard)/dashboard/reports/page.tsx");
const exportsPage = read("src/app/(dashboard)/dashboard/exports/page.tsx");
const settings = read("src/app/(dashboard)/dashboard/settings/page.tsx");
const platform = read("src/app/(dashboard)/dashboard/platform/page.tsx");
const exportForm = read("src/components/export-form.tsx");
const documentEvidencePanel = read("src/components/document-evidence-panel.tsx");
const statusChip = read("src/components/status-chip.tsx");
const reviewWorkspace = read("src/components/transaction-review-workspace.tsx");
const landingPage = read("src/app/page.tsx");

assert.match(designSystem, /singularLabel = label === "records" \? "record"/);
assert.match(designSystem, /value === 1 && singularLabel/);
assert.match(designSystem, /Page \{page\} - \{label\}/);
assert.match(designSystem, /h-11 w-full[\s\S]*placeholder:text-khata-muted[\s\S]*md:h-9 md:text-sm/);
assert.match(designSystem, /sm: "h-11 px-3 text-xs md:h-8"/);
assert.match(designSystem, /inline-flex h-11 items-center[\s\S]*opacity-60 md:h-8/);
assert.match(designSystem, /icon: "h-11 w-11 p-0 md:h-9 md:w-9"/);
assert.match(designSystem, /px-6 py-10 text-center md:py-12/);
assert.match(designSystem, /export const functionalIconClassName = "size-4 shrink-0"/);
assert.match(designSystem, /export const functionalIconStrokeWidth = 2/);
assert.match(designSystem, /export const RetryIcon = RefreshCw/);
assert.match(designSystem, /export function InputWithIcon/);
assert.match(designSystem, /export function FilterField/);
assert.match(designSystem, /export function FilterGrid/);
assert.match(designSystem, /export function FilterActions/);
assert.match(designSystem, /export const filterControlCompactClassName = "md:h-8 md:text-\[13px\]"/);
assert.match(designSystem, /export const filterActionRowClassName = "justify-start border-t border-khata-border\/70 pt-3 sm:justify-end"/);
assert.match(designSystem, /export const filterInlineGridClassName =/);
assert.match(designSystem, /export const filterInlineControlClassName = "h-10 text-\[13px\] md:h-9 md:text-\[13px\]"/);
assert.match(designSystem, /export const filterInlineButtonClassName = "h-10 min-w-24 px-4 text-sm md:h-9"/);
assert.match(designSystem, /export const filterInlineActionsClassName =/);
assert.match(designSystem, /export function FilterInlineField/);
assert.match(designSystem, /export function FilterDateRangeField/);
assert.match(designSystem, /export function FilterPresetLink/);
assert.match(designSystem, /inline-flex h-8 max-w-full items-center gap-1\.5 rounded-full/);
assert.match(designSystem, /num inline-flex h-5 min-w-5 items-center justify-center/);
assert.match(designSystem, /export function TableToolbar/);
assert.match(designSystem, /description\?: React\.ReactNode/);
assert.match(designSystem, /sectionCardDescriptionClassName/);
assert.match(designSystem, /export const externalActionLinkClassName = cn\(/);
assert.match(designSystem, /export const panelTitleClassName =/);
assert.match(designSystem, /export const mutedPanelClassName =/);
assert.match(designSystem, /export type StatusBadgeTone = keyof typeof statusBadgeToneClasses/);
assert.match(designSystem, /brand: "border-khata-green\/30 bg-khata-green\/10 text-khata-green"/);
assert.match(designSystem, /<span className="num text-xs text-khata-muted">/);
assert.match(designSystem, /Omit<ComponentPropsWithoutRef<typeof Link>/);
assert.match(statusChip, /StatusBadge/);
assert.doesNotMatch(statusChip, /toneClasses/);
assert.match(ledger, /<StatusBadge[\s\S]*tone="neutral"[\s\S]*\{filter\}/);
assert.doesNotMatch(ledger, /rounded-md border border-khata-border bg-khata-paperMuted px-2 py-1 text-xs font-medium text-khata-muted/);
assert.match(reviewWorkspace, /<FormMessage[\s\S]*message=\{unsavedDecisionMessage\}[\s\S]*tone="warning"[\s\S]*role="status"/);
assert.doesNotMatch(reviewWorkspace, /border-warning\/30 bg-warning\/10 px-3 py-2/);
assert.match(exportForm, /functionalIconClassName/);
assert.match(exportForm, /functionalIconStrokeWidth/);
assert.doesNotMatch(exportForm, /size-3\.5/);
assert.match(landingPage, /Book a demo[\s\S]*functionalIconClassName/);
assert.doesNotMatch(landingPage, /ArrowRight className="size-4"/);
assert.match(documentEvidencePanel, /externalActionLinkClassName/);
assert.match(documentEvidencePanel, /mutedPanelClassName/);
assert.doesNotMatch(documentEvidencePanel, /rounded-md border border-khata-border bg-khata-paperMuted px-3 py-3 text-sm leading-6 text-khata-muted/);
assert.match(operations, /<RetryIcon[\s\S]*functionalIconClassName[\s\S]*functionalIconStrokeWidth/);
assert.doesNotMatch(operations, /RefreshCw className="size-4"/);
assert.doesNotMatch(designSystem, /MonoClassName/);
assert.match(globalStyles, /\.k-card \{[\s\S]*border-radius: 0\.75rem;/);
assert.match(globalStyles, /--background: #f8fafc/);
assert.match(globalStyles, /--primary: #0a5c36/);
assert.match(overview, /<OverviewMetric[\s\S]*href="\/dashboard\/review-queue"/);
assert.match(overview, /aria-label="Latest review queue records"/);
assert.match(overview, /className=\{overviewMetricsClass\}/);
assert.match(reviewQueue, /<FilterBar action="\/dashboard\/review-queue" className="min-w-0 gap-0 overflow-hidden p-0">/);
assert.match(reviewQueue, /<FilterPresetLink[\s\S]*Needs Review/);
assert.match(reviewQueue, /<FilterPresetLink[\s\S]*Duplicate Risk/);
assert.match(reviewQueue, /<FilterPresetLink[\s\S]*AI Draft/);
assert.match(reviewQueue, /Today[\s\S]*This Month[\s\S]*Q2 FY27/);
assert.match(reviewQueue, /<FilterField label="Search" htmlFor="review-search">/);
assert.match(reviewQueue, /<InputWithIcon/);
assert.match(reviewQueue, /placeholder="Search client, party, invoice, file, or type"/);
assert.match(reviewQueue, /<input type="hidden" name="status" value=\{selectedStatus\} \/>/);
assert.match(reviewQueue, /inputClassName=\{filterControlCompactClassName\}/);
assert.match(reviewQueue, /<FilterGrid className=\{filterInlineGridClassName\}>/);
assert.match(reviewQueue, /<FilterInlineField label="Client" htmlFor="review-client">/);
assert.match(reviewQueue, /All Clients/);
assert.match(reviewQueue, /All Documents/);
assert.match(reviewQueue, /All Risk/);
assert.match(reviewQueue, /<FilterDateRangeField[\s\S]*fromId="review-from"[\s\S]*toId="review-to"/);
assert.match(reviewQueue, /<FilterActions className=\{filterInlineActionsClassName\}>/);
assert.match(reviewQueue, /<Button type="submit" size="sm" className=\{filterInlineButtonClassName\}>/);
assert.match(reviewQueue, /<ActionLink[\s\S]*href="\/dashboard\/review-queue"[\s\S]*size="sm"[\s\S]*className=\{filterInlineButtonClassName\}/);
assert.match(reviewQueue, /<TableToolbar/);
assert.match(reviewQueue, /Open exports/);
assert.match(reviewQueue, /Compact rows/);
assert.match(reviewQueue, /Fixed columns/);
assert.doesNotMatch(reviewQueue, /Bulk Approve/);

for (const [name, source] of [
  ["inbox", inbox],
  ["clients", clientsPage],
  ["ledger", ledger],
  ["operations", operations],
  ["audit logs", auditLogs],
]) {
  assert.match(source, /<FilterGrid/, `${name} should use shared FilterGrid`);
  assert.match(source, /<FilterInlineField/, `${name} filters should use shared inline filter fields`);
  assert.match(source, /<FilterActions className=\{filterInlineActionsClassName\}>/, `${name} should keep actions in the shared inline filter row`);
  assert.match(source, /filterInlineControlClassName/, `${name} filter controls should use inline shared sizing`);
  assert.match(source, /<Button type="submit" size="sm" className=\{filterInlineButtonClassName\}>/, `${name} submit control should match inline field height`);
  assert.match(source, /<TableToolbar/, `${name} table/list card should use shared TableToolbar`);
}

for (const [name, source] of [
  ["ledger", ledger],
  ["audit logs", auditLogs],
]) {
  assert.match(source, /<FilterDateRangeField/, `${name} should use the shared grouped date range filter`);
}

for (const [name, source] of [
  ["inbox", inbox],
  ["clients", clientsPage],
  ["ledger", ledger],
  ["audit logs", auditLogs],
]) {
  assert.match(source, /<InputWithIcon/, `${name} search-like filters should use icon input`);
}

for (const [name, source] of [
  ["overview", overview],
  ["GST summary", gstSummary],
  ["GST period detail", gstPeriodDetail],
  ["reports", reports],
  ["exports", exportsPage],
  ["platform", platform],
  ["client detail", clientDetail],
  ["ledger detail", ledgerDetail],
]) {
  assert.match(source, /<SectionCard[^>]*bodyClassName="p-0">[\s\S]*<TableToolbar/, `${name} table cards should use the shared table toolbar`);
  assert.match(source, /<DataTable/, `${name} should keep shared table rendering`);
}
assert.match(settings, /<SectionCard[\s\S]*<DetailList/, "settings should reuse shared detail components");
assert.doesNotMatch(settings, /Configuration status|SUPABASE_SERVICE_ROLE_KEY|<DataTable/, "settings should not display developer diagnostics or raw member rows");
assert.match(overview, /aria-label=\{`\$\{item\.actionLabel\}, \$\{openCountLabel\(item\.count\)\}`\}/);
assert.ok(!clientDetail.includes('|| "Pending"'));
assert.match(operations, /return "No samples"/);
assert.match(operations, />No action<\/span>/);

const transpiled = ts.transpileModule(formatSource, {
  compilerOptions: {
    module: ts.ModuleKind.ES2022,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const formatModule = await import(
  `data:text/javascript;base64,${Buffer.from(transpiled).toString("base64")}`
);

assert.equal(formatModule.formatDisplayDate("2026-08-11"), "11 Aug 2026");
assert.equal(formatModule.formatDisplayDate("2026-02-30"), "Not provided");
assert.equal(formatModule.formatDisplayDate(null), "Not provided");
assert.equal(
  formatModule.formatDisplayDateTime("2026-09-12T13:11:00.000Z"),
  "12 Sept 2026, 06:41 pm",
);
assert.equal(
  formatModule.formatDisplayDateRange("2026-08-01", "2026-08-31"),
  "01 Aug 2026 to 31 Aug 2026",
);
assert.equal(
  formatModule.formatDisplayDateRange("2026-08-01", "invalid"),
  "Not provided",
);

console.log("OK dashboard shared component checks passed");
