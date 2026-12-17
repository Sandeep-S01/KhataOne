"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export function DashboardReviewDrawer({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);

  function closeDrawer() {
    if (closing.current) return;
    closing.current = true;
    router.back();
  }

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    dialog.showModal();
    closeButton.current?.focus();

    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dashboard-review-drawer-title"
      className="dashboard-review-drawer open:flex open:flex-col"
      onCancel={(event) => {
        event.preventDefault();
        closeDrawer();
      }}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-khata-border px-4 py-1">
        <p id="dashboard-review-drawer-title" className="text-sm font-bold">Review queue</p>
        <button
          ref={closeButton}
          type="button"
          aria-label="Close transaction review"
          onClick={closeDrawer}
          className="inline-flex size-11 items-center justify-center rounded-md text-khata-muted hover:bg-khata-paperMuted hover:text-khata-ink"
        >
          <X className="size-[15px]" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
    </dialog>
  );
}
