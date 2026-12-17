import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { publicBrandHomeLinkClassName } from "@/components/design-system";

export function PublicPageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-khata-paper text-khata-ink">
      <header className="border-b border-khata-border bg-khata-surface">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            aria-label="KhataOne home"
            className={publicBrandHomeLinkClassName}
          >
            <BrandLogo />
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-khata-muted transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khata-green"
          >
            Back to website
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:py-14">
        <p className="k-eyebrow text-khata-green">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-khata-ink">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-khata-muted">
          {description}
        </p>
        <div className="mt-8 space-y-6">{children}</div>
      </main>

      <footer className="border-t border-khata-border bg-khata-surface">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-khata-muted">
          <p>&copy; {new Date().getFullYear()} KhataOne. GST prep only.</p>
          <nav aria-label="Legal and support" className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green"
            >
              Terms of service
            </Link>
            <Link
              href="/contact"
              className="transition hover:text-khata-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khata-green"
            >
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export function PublicInfoSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="k-card p-5">
      <h2 className="text-base font-semibold text-khata-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-khata-muted">
        {children}
      </div>
    </section>
  );
}
