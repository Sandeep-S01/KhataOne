"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { DashboardNav, DashboardUtilityNav, type DashboardNavCounts } from "@/components/dashboard-nav";
import { FirmSwitcher } from "@/components/firm-switcher";
import {
  functionalIconClassName,
  functionalIconStrokeWidth,
} from "@/components/design-system";
import type { ActiveFirm } from "@/lib/firms";

export function DashboardMobileMenu({
  activeFirm,
  availableFirms,
  counts,
}: {
  activeFirm: ActiveFirm;
  availableFirms: ActiveFirm[];
  counts?: DashboardNavCounts | Promise<DashboardNavCounts>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function openMenu() {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
      setIsOpen(true);
    }
  }

  function closeMenu() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }

  useEffect(() => {
    const viewport = window.matchMedia("(min-width: 768px)");
    const handleResize = () => {
      if (viewport.matches) dialogRef.current?.close();
    };
    viewport.addEventListener("change", handleResize);
    return () => viewport.removeEventListener("change", handleResize);
  }, []);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="dashboard-mobile-navigation"
        className="flex size-11 items-center justify-center rounded-md text-khata-muted transition hover:bg-khata-paperMuted hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:size-9"
      >
        <span className="sr-only">Open workspace navigation</span>
        <Menu
          className={functionalIconClassName}
          strokeWidth={functionalIconStrokeWidth}
          aria-hidden="true"
        />
      </button>
      <dialog
        ref={dialogRef}
        id="dashboard-mobile-navigation"
        aria-label="Workspace navigation"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => {
          setIsOpen(false);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMenu();
          }
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-slate-950/30 md:hidden"
      >
        <div className="absolute left-0 top-0 flex h-dvh w-[min(258px,calc(100vw-24px))] flex-col overflow-hidden border-r border-khata-border dashboard-sidebar">
          <div className="flex items-center justify-between gap-2 px-4 py-1">
            <Link
              href="/dashboard"
              onClick={closeMenu}
              className="dashboard-brand block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green"
              aria-label="KhataOne dashboard"
            >
              <BrandLogo />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close workspace navigation"
              className="flex size-11 shrink-0 items-center justify-center rounded-md text-khata-muted transition hover:bg-khata-paperMuted hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green md:size-9"
            >
              <X
                className={functionalIconClassName}
                strokeWidth={functionalIconStrokeWidth}
                aria-hidden="true"
              />
            </button>
          </div>
          <div className="relative z-10 px-2.5">
            <FirmSwitcher activeFirm={activeFirm} availableFirms={availableFirms} />
          </div>
          <DashboardNav counts={counts} onNavigate={closeMenu} />
          <DashboardUtilityNav onNavigate={closeMenu} />
        </div>
      </dialog>
    </div>
  );
}
