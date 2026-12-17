"use client";

import {
  FileDown,
  FileText,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Receipt,
  ScrollText,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, use, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { dashboardNavItems } from "@/lib/dashboard/nav";
import {
  functionalIconClassName,
  functionalIconStrokeWidth,
  sidebarSectionLabelClassName,
} from "@/components/design-system";
import { cn } from "@/lib/utils";
import { LinkNavigationProgress } from "@/components/navigation-progress";

const iconByHref: Record<string, LucideIcon> = {
  "/dashboard": LayoutDashboard,
  "/dashboard/clients": Users,
  "/dashboard/inbox": Inbox,
  "/dashboard/review-queue": ListChecks,
  "/dashboard/ledger": Receipt,
  "/dashboard/gst-summary": ShieldCheck,
  "/dashboard/reports": FileText,
  "/dashboard/exports": FileDown,
  "/dashboard/audit-logs": ScrollText,
  "/dashboard/operations": Wrench,
  "/dashboard/settings": Settings,
  "/dashboard/help": LifeBuoy,
};

const groups = [
  {
    title: "Workspace",
    items: ["/dashboard", "/dashboard/inbox", "/dashboard/review-queue", "/dashboard/clients"],
  },
  {
    title: "Accounting",
    items: ["/dashboard/ledger", "/dashboard/gst-summary", "/dashboard/reports", "/dashboard/exports"],
  },
  {
    title: "Administration",
    items: ["/dashboard/audit-logs", "/dashboard/operations"],
  },
];

const utilityItems = [
  { label: "Settings", href: "/dashboard/settings" as Route },
  { label: "Help", href: "/dashboard/help" as Route },
];

type DashboardNavItem = (typeof dashboardNavItems)[number];

export type DashboardNavCounts = {
  inbox: number | null;
  reviewQueue: number | null;
};

type NavCountBadge = {
  value: number;
  tone: "neutral" | "warning";
};

function countBadgeForHref(href: string, counts?: DashboardNavCounts): NavCountBadge | null {
  if (href === "/dashboard/inbox" && typeof counts?.inbox === "number" && counts.inbox > 0) {
    return { value: counts.inbox, tone: "neutral" };
  }

  if (
    href === "/dashboard/review-queue" &&
    typeof counts?.reviewQueue === "number" &&
    counts.reviewQueue > 0
  ) {
    return { value: counts.reviewQueue, tone: "warning" };
  }

  return null;
}

function formatBadgeCount(value: number) {
  return value > 99 ? "99+" : String(value);
}

function NavBadge({ badge, collapsed }: { badge: NavCountBadge; collapsed: boolean }) {
  return (
    <span
      className={cn(
        collapsed
          ? "absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full text-[9px] font-bold leading-none tabular-nums ring-2 ring-khata-surface"
          : "ml-auto inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded px-1.5 text-[11px] font-bold leading-none tabular-nums",
        badge.tone === "warning"
          ? collapsed ? "bg-warning/20 text-warning-foreground" : "bg-warning/15 text-warning-foreground"
          : "bg-khata-paperMuted text-khata-ink/70",
      )}
      aria-label={`${formatBadgeCount(badge.value)} open`}
    >
      {formatBadgeCount(badge.value)}
    </span>
  );
}

function DeferredNavBadge({ counts, href, collapsed }: {
  counts: Promise<DashboardNavCounts>;
  href: string;
  collapsed: boolean;
}) {
  const badge = countBadgeForHref(href, use(counts));
  return badge ? <NavBadge badge={badge} collapsed={collapsed} /> : null;
}

function DashboardNavLink({
  item,
  icon: Icon,
  isActive,
  collapsed,
  pathname,
  onNavigate,
  badge,
  countsPromise,
}: {
  item: DashboardNavItem;
  icon: LucideIcon;
  isActive: boolean;
  collapsed: boolean;
  pathname: string;
  onNavigate?: () => void;
  badge?: NavCountBadge | null;
  countsPromise?: Promise<DashboardNavCounts>;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const tooltipId = useId();
  const countId = useId();
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ left: 0, top: 0 });

  useLayoutEffect(() => {
    if (!collapsed || !tooltipVisible) {
      return;
    }

    const updatePosition = () => {
      const rect = linkRef.current?.getBoundingClientRect();

      if (rect) {
        setTooltipPosition({
          left: rect.right + 8,
          top: rect.top + rect.height / 2,
        });
      }
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [collapsed, tooltipVisible]);

  useEffect(() => {
    if (!collapsed || !tooltipVisible) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setTooltipVisible(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [collapsed, tooltipVisible]);

  const showTooltip = () => {
    if (collapsed) {
      setTooltipVisible(true);
    }
  };

  const hideTooltip = () => setTooltipVisible(false);
  const href = item.href as string;
  const badgeLabel = badge ? `${formatBadgeCount(badge.value)} open` : null;
  const collapsedLabel = badgeLabel ? `${item.label}, ${badgeLabel}` : item.label;

  return (
    <>
      <Link
        ref={linkRef}
        href={item.href}
        prefetch={process.env.NEXT_PUBLIC_KHATAONE_PREFETCH_EXPERIMENT === "1" &&
          (pathname === href || href === "/dashboard") ? false : undefined}
        onClick={onNavigate}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setTooltipVisible(false);
          }
        }}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        aria-current={isActive ? "page" : undefined}
        aria-label={collapsed ? collapsedLabel : undefined}
        aria-describedby={[
          collapsed && tooltipVisible ? tooltipId : null,
          countsPromise ? countId : null,
        ].filter(Boolean).join(" ") || undefined}
        className={cn(
          "relative flex items-center rounded-lg text-[13px] font-medium leading-[18px] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green",
          collapsed
            ? "mx-auto h-8 w-full justify-center"
            : "min-h-11 gap-2 px-2.5 py-1 md:min-h-8",
          isActive
            ? "bg-khata-green/10 font-bold text-khata-green before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-khata-green"
            : "text-khata-ink/75 hover:bg-khata-paperMuted hover:text-khata-ink",
        )}
      >
        <Icon
          className={functionalIconClassName}
          strokeWidth={functionalIconStrokeWidth}
          aria-hidden="true"
        />
        {!collapsed && (
          <>
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
          </>
        )}
        {badge && <NavBadge badge={badge} collapsed={collapsed} />}
        {countsPromise && (
          <span id={countId} className="contents">
            <Suspense fallback={
              <span className={collapsed ? "sr-only" : "ml-auto text-xs text-khata-muted"}
                aria-label={`${item.label} count loading`}>…</span>
            }>
              <DeferredNavBadge counts={countsPromise} href={href} collapsed={collapsed} />
            </Suspense>
          </span>
        )}
        <LinkNavigationProgress />
      </Link>
      {collapsed && tooltipVisible && typeof document !== "undefined" &&
        createPortal(
          <span
            id={tooltipId}
            role="tooltip"
            className="pointer-events-none fixed z-50 -translate-y-1/2 whitespace-nowrap rounded-md bg-khata-ink px-2 py-1 text-xs font-medium text-ink-foreground shadow-lg"
            style={tooltipPosition}
          >
            {item.label}
          </span>,
          document.body,
        )}
    </>
  );
}

export function DashboardNav({
  onNavigate,
  collapsed = false,
  counts,
}: {
  onNavigate?: () => void;
  collapsed?: boolean;
  counts?: DashboardNavCounts | Promise<DashboardNavCounts>;
}) {
  const pathname = usePathname();
  const itemByHref = new Map(
    dashboardNavItems.map((item) => [item.href as string, item]),
  );

  return (
    <nav
      className={cn(
        "min-h-0 flex-1 overflow-y-auto k-scrollbar",
        collapsed ? "space-y-3 px-2 py-2.5" : "px-2.5 py-2.5",
      )}
      aria-label="Workspace"
    >
      {groups.map((group) => {
        const items = group.items
          .map((href) => itemByHref.get(href))
          .filter((item): item is (typeof dashboardNavItems)[number] =>
            Boolean(item),
          );

        return (
          <div key={group.title} className={collapsed ? "space-y-1" : "mb-3 last:mb-0"}>
            {!collapsed && (
              <p className={sidebarSectionLabelClassName}>
                {group.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {items.map((item) => {
                const href = item.href as string;
                const Icon = iconByHref[href] ?? LayoutDashboard;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(`${href}/`));
                const countsPromise = counts && "then" in counts ? counts : undefined;
                const badge = countBadgeForHref(href, counts && !("then" in counts) ? counts : undefined);

                return (
                  <li key={href}>
                    <DashboardNavLink
                      item={item}
                      icon={Icon}
                      isActive={isActive}
                      collapsed={collapsed}
                      pathname={pathname}
                      onNavigate={onNavigate}
                      badge={badge}
                      countsPromise={href === "/dashboard/inbox" || href === "/dashboard/review-queue" ? countsPromise : undefined}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export function DashboardUtilityNav({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void;
  collapsed?: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Workspace utilities"
      className={cn(
        "border-t border-khata-border/80",
        collapsed ? "px-2 py-2" : "px-2.5 py-2",
      )}
    >
      <ul className="space-y-1">
        {utilityItems.map((item) => {
          const href = item.href as string;
          const Icon = iconByHref[href] ?? Settings;
          const isActive =
            pathname === href ||
            (href !== "/dashboard/help" && pathname.startsWith(`${href}/`));

          return (
            <li key={href}>
              <DashboardNavLink
                item={item}
                icon={Icon}
                isActive={isActive}
                collapsed={collapsed}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
