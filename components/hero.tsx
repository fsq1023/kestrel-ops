import { ArrowRight, ArrowDown } from "lucide-react";
import { HashLink } from "@/components/hash-link";
import { Container } from "@/lib/container";
import { BOOK_URL, primaryBtn, secondaryBtn } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 right-[-20%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(163,59,22,0.16),transparent_68%)]" />
        <div className="absolute bottom-[-8%] left-[-12%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(30,51,40,0.14),transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(20 23 17 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(20 23 17 / 0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:py-24">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-rust">
            Automation for small service businesses
          </p>
          <h1 className="mt-4 font-serif text-[2.35rem] leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
            Stop copying leads between tabs.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            We connect your forms, sheets and inbox so every enquiry is logged
            and you get notified in seconds.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryBtn}
            >
              Start a project
              <ArrowRight className="size-4" strokeWidth={1.75} />
            </a>
            <HashLink href="#process" className={secondaryBtn}>
              See how it works
              <ArrowDown className="size-4" strokeWidth={1.75} />
            </HashLink>
          </div>
          <p className="mt-8 text-sm tracking-wide text-muted">
            n8n · Google Sheets · Gmail · Slack
          </p>
        </div>
        <HeroDiagram />
      </Container>
    </section>
  );
}

function HeroDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <svg
        viewBox="0 0 520 420"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="A form, inbox and sheet connected through n8n, with an alert going out."
      >
        <defs>
          <linearGradient id="cardFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7f3eb" />
            <stop offset="100%" stopColor="#efe8d8" />
          </linearGradient>
        </defs>

        <path
          d="M150 118 C150 170 150 170 260 200"
          fill="none"
          stroke="#a33b16"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />
        <path
          d="M370 118 C370 170 370 170 260 200"
          fill="none"
          stroke="#a33b16"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />
        <path
          d="M150 338 C150 280 150 280 260 236"
          fill="none"
          stroke="#a33b16"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />
        <path
          d="M370 338 C370 280 370 280 260 236"
          fill="none"
          stroke="#1e3328"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />

        <g>
          <rect x="70" y="42" width="160" height="76" rx="10" fill="url(#cardFill)" stroke="#d4cdb8" />
          <rect x="86" y="58" width="72" height="8" rx="4" fill="#a33b16" opacity="0.85" />
          <rect x="86" y="76" width="118" height="6" rx="3" fill="#d4cdb8" />
          <rect x="86" y="90" width="92" height="6" rx="3" fill="#d4cdb8" />
          <text x="86" y="36" fill="#4f534a" fontSize="11" fontFamily="ui-sans-serif, system-ui">
            Website form
          </text>
        </g>

        <g>
          <rect x="290" y="42" width="160" height="76" rx="10" fill="url(#cardFill)" stroke="#d4cdb8" />
          <rect x="306" y="62" width="18" height="14" rx="2" fill="none" stroke="#a33b16" strokeWidth="1.5" />
          <path d="M306 64 L315 72 L324 64" fill="none" stroke="#a33b16" strokeWidth="1.5" />
          <rect x="332" y="64" width="96" height="6" rx="3" fill="#d4cdb8" />
          <rect x="332" y="80" width="78" height="6" rx="3" fill="#d4cdb8" />
          <rect x="332" y="96" width="54" height="6" rx="3" fill="#d4cdb8" />
          <text x="306" y="36" fill="#4f534a" fontSize="11" fontFamily="ui-sans-serif, system-ui">
            Inbox
          </text>
        </g>

        <g>
          <rect x="186" y="168" width="148" height="88" rx="12" fill="#141711" />
          <path d="M260 186 L278 222 L260 212 L242 222Z" fill="#a33b16" />
          <text
            x="260"
            y="242"
            textAnchor="middle"
            fill="#f7f3eb"
            fontSize="12"
            fontFamily="ui-sans-serif, system-ui"
          >
            n8n
          </text>
        </g>

        <g>
          <rect x="70" y="314" width="160" height="76" rx="10" fill="url(#cardFill)" stroke="#d4cdb8" />
          <rect x="86" y="332" width="28" height="8" rx="2" fill="#1e3328" />
          <rect x="118" y="332" width="28" height="8" rx="2" fill="#a33b16" opacity="0.7" />
          <rect x="150" y="332" width="28" height="8" rx="2" fill="#d4cdb8" />
          <rect x="86" y="348" width="128" height="5" rx="2" fill="#d4cdb8" />
          <rect x="86" y="360" width="128" height="5" rx="2" fill="#d4cdb8" />
          <rect x="86" y="372" width="88" height="5" rx="2" fill="#d4cdb8" />
          <text x="86" y="308" fill="#4f534a" fontSize="11" fontFamily="ui-sans-serif, system-ui">
            Google Sheet
          </text>
        </g>

        <g>
          <rect x="290" y="314" width="160" height="76" rx="10" fill="#1e3328" />
          <circle cx="318" cy="352" r="10" fill="none" stroke="#f7f3eb" strokeWidth="1.5" />
          <path d="M318 346 v7 h5" fill="none" stroke="#f7f3eb" strokeWidth="1.5" />
          <text x="338" y="348" fill="#f7f3eb" fontSize="12" fontFamily="ui-sans-serif, system-ui">
            Alert in seconds
          </text>
          <text x="338" y="366" fill="#c8d4cc" fontSize="11" fontFamily="ui-sans-serif, system-ui">
            Slack or Gmail
          </text>
        </g>
      </svg>
    </div>
  );
}
