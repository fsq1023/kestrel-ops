import { Container } from "@/lib/container";

const steps = [
  {
    n: "01",
    title: "Map every entry point",
    body: "Website form, Google Form, Instagram DMs forwarded to email, the inbox you actually check. We write it down first.",
  },
  {
    n: "02",
    title: "Wire the tools you already use",
    body: "n8n sits in the middle. Sheets holds the log. Gmail and Slack carry the ping. No new dashboard to learn.",
  },
  {
    n: "03",
    title: "Set the rules",
    body: "What counts as a lead. Who gets the alert. What gets a row. What gets a reminder two days later.",
  },
  {
    n: "04",
    title: "Hand it over",
    body: "A 30-minute walkthrough. A sheet you can sort. A note on how to pause it. You own the workflow.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-t border-line bg-paper"
      aria-labelledby="process-heading"
    >
      <Container className="py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
          02 / Process
        </p>
        <h2
          id="process-heading"
          className="mt-3 max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          How it works
        </h2>
        <p className="mt-3 max-w-lg text-muted">
          Four steps. No platform lock-in. You keep the accounts.
        </p>
        <ol className="mt-12 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.n}
              className={`relative border-t border-line py-8 pr-6 lg:border-t-0 lg:border-l lg:py-0 lg:pl-6 ${
                i === 0 ? "lg:border-l-0 lg:pl-0" : ""
              }`}
            >
              <span className="font-serif text-3xl text-rust">{step.n}</span>
              <h3 className="mt-4 text-lg font-medium tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
