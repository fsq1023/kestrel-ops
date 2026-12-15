import { HashLink } from "@/components/hash-link";
import { KestrelMark } from "@/components/kestrel-mark";
import { Container } from "@/lib/container";
import { NAV_LINKS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-forest text-cream">
      <Container className="py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-medium">
              <KestrelMark className="size-6" />
              Kestrel Ops
            </p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-cream/70">
              Automation for small service businesses.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2 sm:items-end">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <HashLink
                    href={link.href}
                    className="text-sm text-cream/80 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                  >
                    {link.label}
                  </HashLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-sm text-cream/60">
          Built as a portfolio demo
        </p>
      </Container>
    </footer>
  );
}
