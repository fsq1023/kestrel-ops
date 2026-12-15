import { Clock, Folders, MessageCircleDashed } from "lucide-react";
import { Container } from "@/lib/container";

const pains = [
  {
    icon: Folders,
    title: "Leads sit in three tools",
    body: "The form dumps to email. The quote lives in a chat. The follow-up is a note on your phone. Nothing is the source of truth.",
  },
  {
    icon: Clock,
    title: "You find out too late",
    body: "A job request arrives Friday. You see it Monday. They already booked someone who replied on Friday.",
  },
  {
    icon: MessageCircleDashed,
    title: "Follow-up is a guess",
    body: "You chase the ones who shout. Quiet quotes go cold. There is no list, so there is no rhythm.",
  },
];

export function Problem() {
  return (
    <section className="border-t border-line bg-paper-2" aria-labelledby="problem-heading">
      <Container className="py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
          01 / The gap
        </p>
        <h2
          id="problem-heading"
          className="mt-3 max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          Enquiries should not depend on your memory.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((pain) => (
            <article
              key={pain.title}
              className="rounded-md border border-line bg-cream p-6"
            >
              <pain.icon
                className="size-5 text-rust"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-medium tracking-tight text-ink">
                {pain.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{pain.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
