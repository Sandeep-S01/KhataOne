"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Building2, Menu } from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { DashboardNav, DashboardUtilityNav } from "@/components/dashboard-nav";
import { FirmSwitcher } from "@/components/firm-switcher";
import {
  functionalIconClassName,
  functionalIconStrokeWidth,
} from "@/components/design-system";
import { cn } from "@/lib/utils";
import type { ActiveFirm } from "@/lib/firms";

const SIDEBAR_STORAGE_KEY = "khataone_sidebar_collapsed";
const SIDEBAR_STORAGE_EVENT = "khataone-sidebar-collapsed-change";

const SIDEBAR_RAIL_QUERY = "(max-width: 1099px)";
let sessionPreference: boolean | undefined;

function readSidebarCollapsed() {
  if (sessionPreference !== undefined) return sessionPreference;
  try {
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (stored !== null) return stored === "true";
  } catch {
    // Use the responsive default if storage is unavailable.
  }
  return window.matchMedia(SIDEBAR_RAIL_QUERY).matches;
}

function subscribeToSidebarCollapsed(onStoreChange: () => void) {
  const viewport = window.matchMedia(SIDEBAR_RAIL_QUERY);
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(SIDEBAR_STORAGE_EVENT, onStoreChange);
  viewport.addEventListener("change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(SIDEBAR_STORAGE_EVENT, onStoreChange);
    viewport.removeEventListener("change", onStoreChange);
  };
}

function useSidebarCollapsed() {
  return useSyncExternalStore(subscribeToSidebarCollapsed, readSidebarCollapsed, () => false);
}

function toggleSidebar() {
  const collapsed = !readSidebarCollapsed();
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed));
  } catch {
    sessionPreference = collapsed;
  }
  window.dispatchEvent(new Event(SIDEBAR_STORAGE_EVENT));
}

export function DashboardSidebarToggle() {
  const isCollapsed = useSidebarCollapsed();
  const label = isCollapsed ? "Expand sidebar" : "Collapse sidebar";

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (
        !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "b" ||
        event.defaultPrevented || !window.matchMedia("(min-width: 768px)").matches ||
        (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable], dialog, [role='dialog']"))
      ) return;

      event.preventDefault();
      toggleSidebar();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleSidebar}
      aria-label={label}
      aria-expanded={!isCollapsed}
      aria-controls="dashboard-sidebar"
      title={label + " (Ctrl+B)"}
      className="hidden size-8 shrink-0 items-center justify-center rounded-md text-khata-muted hover:bg-khata-paperMuted hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-khata-green md:flex"
    >
      <Menu className={functionalIconClassName} strokeWidth={functionalIconStrokeWidth} aria-hidden="true" />
    </button>
  );
}

export type DashboardSidebarCounts = {
  inbox: number | null;
  reviewQueue: number | null;
};

export function DashboardSidebar({
  activeFirm,
  availableFirms,
  counts,
}: {
  activeFirm: ActiveFirm;
  availableFirms: ActiveFirm[];
  counts?: DashboardSidebarCounts | Promise<DashboardSidebarCounts>;
}) {
  const isCollapsed = useSidebarCollapsed();
  const firmName = activeFirm.name ?? "Firm Workspace";

  return (
    <aside
      id="dashboard-sidebar"
      aria-label="Workspace navigation"
      className={cn(
        "dashboard-sidebar sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-khata-border md:flex",
        isCollapsed ? "w-[60px]" : "w-[210px]",
      )}
    >
      <div className={cn("flex h-[50px] shrink-0 items-center", isCollapsed ? "justify-center" : "px-4")}>
        <Link
          href="/dashboard"
          prefetch={process.env.NEXT_PUBLIC_KHATAONE_PREFETCH_EXPERIMENT === "1" ? false : undefined}
          className="dashboard-brand inline-flex h-8 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-khata-green"
          aria-label="KhataOne dashboard"
        >
          <BrandLogo compact={isCollapsed} />
        </Link>
      </div>

      <div className="relative z-10 shrink-0 px-2.5">
        {!isCollapsed ? (
          <FirmSwitcher activeFirm={activeFirm} availableFirms={availableFirms} />
        ) : (
          <button
            type="button"
            onClick={toggleSidebar}
            className="mx-auto flex h-10 w-full items-center justify-center rounded-lg border border-khata-border bg-khata-surface text-khata-green hover:bg-khata-paperMuted focus-visible:outline focus-visible:outline-2 focus-visible:outline-khata-green"
            aria-label={"Expand sidebar to switch firm. Current firm: " + firmName}
            title={firmName}
          >
            <Building2 className={functionalIconClassName} strokeWidth={functionalIconStrokeWidth} aria-hidden="true" />
          </button>
        )}
      </div>

      <DashboardNav collapsed={isCollapsed} counts={counts} />
      <DashboardUtilityNav collapsed={isCollapsed} />
    </aside>
  );
}
