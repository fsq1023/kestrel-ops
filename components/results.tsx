import { Quote } from "lucide-react";
import { Container } from "@/lib/container";

export function Results() {
  return (
    <section
      id="results"
      className="scroll-mt-24 border-t border-line bg-paper"
      aria-labelledby="results-heading"
    >
      <Container className="py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
          04 / Results
        </p>
        <h2
          id="results-heading"
          className="mt-3 max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          What a wired intake looks like.
        </h2>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <article className="rounded-md bg-forest p-6 text-cream sm:p-8">
            <p className="text-[11px] font-medium uppercase tracking-wider text-cream/70">
              Example
            </p>
            <p className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">
              <span className="whitespace-nowrap">11 min → 42 sec</span>
            </p>
            <p className="mt-3 text-sm leading-6 text-cream/80">
              Time from form submit to first human ping, after the sheet and
              Slack alert went live.
            </p>
          </article>
          <article className="rounded-md bg-ink p-6 text-cream sm:p-8">
            <p className="text-[11px] font-medium uppercase tracking-wider text-cream/70">
              Example
            </p>
            <p className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">
              0 missed
            </p>
            <p className="mt-3 text-sm leading-6 text-cream/80">
              No form lead went unlogged in 90 days. Every row had an owner
              and a timestamp.
            </p>
          </article>
          <figure className="rounded-md border border-line bg-cream p-6 sm:p-8">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              Example
            </p>
            <Quote
              className="mt-4 size-5 text-rust"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <blockquote className="mt-3 text-base leading-7 text-ink">
              “We were losing Friday jobs to whoever replied first. Now the
              sheet pings me before I lock the van.”
            </blockquote>
            <figcaption className="mt-4 text-sm text-muted">
              Mara, residential cleaning
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
