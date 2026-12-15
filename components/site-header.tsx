import { Menu, X } from "lucide-react";
import { HashLink } from "@/components/hash-link";
import { KestrelMark } from "@/components/kestrel-mark";
import { BOOK_URL, NAV_LINKS, primaryBtn } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <HashLink
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[70] focus:rounded-sm focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-cream focus:outline-none"
      >
        Skip to content
      </HashLink>
      <span id="nav-closed" className="sr-only" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <HashLink
          href="#top"
          className="flex min-w-0 items-center gap-2 rounded-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <KestrelMark className="size-7 shrink-0" />
          <span className="truncate text-[15px] font-medium tracking-tight">
            Kestrel Ops
          </span>
        </HashLink>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <HashLink
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {link.label}
            </HashLink>
          ))}
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryBtn}
          >
            Book a call
          </a>
        </nav>
        <HashLink
          href="#nav-menu"
          className="inline-flex size-11 items-center justify-center rounded-sm text-ink md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          aria-label="Open menu"
        >
          <Menu className="size-5" strokeWidth={1.75} />
        </HashLink>
      </div>
    </header>

      <nav
        id="nav-menu"
        className="fixed inset-0 z-[60] flex-col overflow-y-auto bg-paper"
        aria-label="Mobile"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <span className="flex items-center gap-2 text-[15px] font-medium tracking-tight">
            <KestrelMark className="size-7" />
            Kestrel Ops
          </span>
          <HashLink
            href="#nav-closed"
            className="inline-flex size-11 items-center justify-center rounded-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            aria-label="Close menu"
          >
            <X className="size-5" strokeWidth={1.75} />
          </HashLink>
        </div>
        <div className="flex flex-1 flex-col gap-1 px-4 py-6">
          {NAV_LINKS.map((link) => (
            <HashLink
              key={link.href}
              href={link.href}
              className="rounded-sm px-2 py-3 text-lg text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {link.label}
            </HashLink>
          ))}
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${primaryBtn} mt-4 w-full`}
          >
            Book a call
          </a>
        </div>
      </nav>
    </>
  );
}
