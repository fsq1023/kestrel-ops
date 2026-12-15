import { Check } from "lucide-react";
import { Container } from "@/lib/container";
import { BOOK_URL, primaryBtn, secondaryBtn } from "@/lib/site";

const plans = [
  {
    name: "Starter",
    price: "$150",
    blurb: "One intake path, logged and pinged.",
    featured: false,
    points: [
      "One source: form or inbox",
      "Google Sheet log",
      "One Slack or Gmail alert",
      "Short handover note",
    ],
  },
  {
    name: "Lead desk",
    price: "$350",
    blurb: "The usual setup for a busy phone.",
    featured: true,
    points: [
      "Form and inbox into one sheet",
      "Slack or Gmail alert",
      "Basic follow-up reminder",
      "30-minute walkthrough",
    ],
  },
  {
    name: "Ops setup",
    price: "$800",
    blurb: "Several sources, one shared log.",
    featured: false,
    points: [
      "Multiple sources and routing",
      "Follow-up queue and digest",
      "Team handover session",
      "One-page ops map",
    ],
  },
];

export function Pricing() {
  return (
    <section
      className="border-t border-line bg-paper-2"
      aria-labelledby="pricing-heading"
    >
      <Container className="py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
          05 / Pricing
        </p>
        <h2
          id="pricing-heading"
          className="mt-3 max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          One-off. No monthly fee.
        </h2>
        <p className="mt-3 max-w-lg text-muted">
          You host n8n, or we use the instance you already have. Google and
          Slack stay on your accounts.
        </p>
        <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-md border p-6 sm:p-7 ${
                plan.featured
                  ? "border-rust bg-cream shadow-[0_0_0_1px_rgba(163,59,22,0.35)]"
                  : "border-line bg-cream"
              }`}
            >
              {plan.featured ? (
                <p className="text-[11px] font-medium uppercase tracking-wider text-rust">
                  Most booked
                </p>
              ) : (
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  One-off
                </p>
              )}
              <h3 className="mt-3 text-lg font-medium tracking-tight text-ink">
                {plan.name}
              </h3>
              <p className="mt-2 font-serif text-5xl tracking-tight text-ink">
                {plan.price}
              </p>
              <p className="mt-1 text-sm text-muted">one-off · no monthly fee</p>
              <p className="mt-4 text-sm leading-6 text-muted">{plan.blurb}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                {plan.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-ink-soft">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-rust"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${plan.featured ? primaryBtn : secondaryBtn} mt-8 w-full`}
              >
                Book a call
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
