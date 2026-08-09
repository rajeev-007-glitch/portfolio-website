import { Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const thread = [
  { who: "Priya", role: "Backend engineer", text: "checkout-api p99 latency is climbing again after deploy. anyone seen this?", self: false },
  { who: "Platform Intelligence Bot", role: "AI assistant", text: "This matches a prior incident on checkout-api. Previous root cause and the debugging steps that resolved it are in the runbook below.", self: true },
  { who: "Platform Intelligence Bot", role: "AI assistant", text: "Surfacing: resolved ticket history · platform runbook · dashboards used last time.", self: true },
];

const capabilities = [
  { title: "Trained on platform knowledge", body: "Runbooks, incident histories and resolved tickets." },
  { title: "Listens in Slack threads", body: "When a thread discusses an active issue, it joins with context." },
  { title: "Cuts repetitive support", body: "Prior solutions and debugging steps surface without a human relay." },
];

export function PlatformBot() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="ai + platform engineering"
          title="Platform Intelligence Bot"
          lead="An internal AI assistant that answers platform questions where engineers already ask them — in Slack."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-12">
          <Reveal>
            <div className="panel overflow-hidden">
              <div className="flex items-center gap-2 border-b border-border/80 px-5 py-3">
                <span className="size-2 rounded-full bg-destructive/70" aria-hidden="true" />
                <span className="size-2 rounded-full bg-accent-amber/70" aria-hidden="true" />
                <span className="size-2 rounded-full bg-primary/70" aria-hidden="true" />
                <span className="mono-label ml-2">#platform-support</span>
              </div>
              <ul className="space-y-4 p-5 sm:p-6">
                {thread.map((m, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      className={
                        m.self
                          ? "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/12 text-primary"
                          : "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface-raised font-mono text-xs text-muted-foreground"
                      }
                      aria-hidden="true"
                    >
                      {m.self ? <Sparkles className="size-4" /> : m.who.slice(0, 2)}
                    </span>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold">{m.who}</span>
                        <span className="mono-label text-[0.5625rem]">{m.role}</span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                    </div>
                  </li>
                ))}
                <li className="flex items-center gap-2 pl-11">
                  <span className="pulse-node size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="mono-label text-[0.5625rem]">bot is reading thread context</span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ul className="space-y-3">
              {capabilities.map((c) => (
                <li key={c.title} className="rounded-lg border border-border bg-surface/50 p-5">
                  <p className="font-display text-base font-semibold">{c.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </li>
              ))}
              <li className="flex flex-wrap gap-1.5 pt-1">
                {["AWS Bedrock", "SageMaker", "Lambda", "Slack Events API"].map((t) => (
                  <span key={t} className="rounded border border-primary/25 px-2 py-0.5 font-mono text-[0.625rem] text-primary/90">
                    {t}
                  </span>
                ))}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}