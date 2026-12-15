import { ChevronDown } from "lucide-react";
import { Container } from "@/lib/container";

const items = [
  {
    q: "Do I need to know n8n?",
    a: "No. You need a Google account and the inboxes you already use. We build it. You get a walkthrough and a note on how to pause it.",
  },
  {
    q: "Where does the data live?",
    a: "In your Google Sheet and your n8n instance. We do not keep a copy of your leads. Credentials stay in your accounts.",
  },
  {
    q: "How long does it take?",
    a: "Starter in a few days. Lead desk about a week. Ops setup around two weeks, depending on how many sources you have and how fast we can get access.",
  },
  {
    q: "What if my form is on Squarespace, Wix or WordPress?",
    a: "If it can send email or a webhook, we can catch it. If it cannot, we will say so on the call before you pay.",
  },
  {
    q: "What happens after handover?",
    a: "You can change the sheet. You can pause the workflow. Extra sources or new tools are a new quote, not a surprise invoice.",
  },
];

export function Faq() {
  return (
    <section className="border-t border-line bg-paper" aria-labelledby="faq-heading">
      <Container className="py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
          06 / FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-3 max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          Straight answers.
        </h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                {item.q}
                <ChevronDown
                  className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 pr-8 text-sm leading-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
