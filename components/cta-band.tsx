import { ArrowRight } from "lucide-react";
import { Container } from "@/lib/container";
import { BOOK_URL } from "@/lib/site";

export function CtaBand() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-ink bg-ink text-cream"
      aria-labelledby="contact-heading"
    >
      <Container className="relative overflow-hidden py-16 sm:py-20">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(163,59,22,0.45),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
            07 / Next
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl"
          >
            Your next enquiry should already be in the sheet.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-cream/75 sm:text-base">
            Tell us where jobs come in today. We will say what we can wire, what
            we cannot, and which plan fits.
          </p>
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-rust px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-rust-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            Start a project
            <ArrowRight className="size-4" strokeWidth={1.75} />
          </a>
        </div>
      </Container>
    </section>
  );
}
