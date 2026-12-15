import {
  Bell,
  BookOpen,
  CalendarClock,
  ClipboardPen,
  Inbox,
  Newspaper,
} from "lucide-react";
import { Container } from "@/lib/container";

const features = [
  {
    icon: ClipboardPen,
    title: "Form to sheet",
    body: "Website and Google Forms write a row the moment someone submits. No copy-paste.",
  },
  {
    icon: Inbox,
    title: "Inbox capture",
    body: "New enquiry emails are parsed and logged. Replies stay in Gmail, where you already work.",
  },
  {
    icon: Bell,
    title: "Instant notify",
    body: "Slack or email within seconds. Phone if you need it on the job.",
  },
  {
    icon: CalendarClock,
    title: "Follow-up queue",
    body: "Open quotes get a reminder. You pick the delay. Nothing lives only in your head.",
  },
  {
    icon: Newspaper,
    title: "Weekly digest",
    body: "Monday morning: new leads, open quotes, stale rows. One email, one sheet.",
  },
  {
    icon: BookOpen,
    title: "Handover docs",
    body: "A one-page map of the workflow. Credentials stay in your accounts. You can pause it.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-line bg-paper-2"
      aria-labelledby="services-heading"
    >
      <Container className="py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
          03 / Services
        </p>
        <h2
          id="services-heading"
          className="mt-3 max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          The jobs we actually take.
        </h2>
        <p className="mt-3 max-w-lg text-muted">
          Wiring, not software. We build on n8n and the tools you already pay
          for.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-md border border-line bg-cream p-6"
            >
              <feature.icon
                className="size-5 text-rust"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-medium tracking-tight text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{feature.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
