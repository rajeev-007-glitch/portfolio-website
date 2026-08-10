import { useState } from "react";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import { caseStudies } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Tilt } from "./effects";
import { cn } from "@/lib/utils";

export function CaseStudies() {
  const [open, setOpen] = useState<string | null>(caseStudies[0]?.id ?? null);

  return (
    <section id="work" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="systems modernized"
          title="Five systems, taken from legacy to production-grade."
          lead="Each one shipped with zero downtime as a hard requirement."
        />

        <div className="mt-12 space-y-3">
          {caseStudies.map((cs, i) => {
            const isOpen = open === cs.id;
            return (
              <Reveal key={cs.id} delay={i * 90} variant="pop">
                <Tilt max={3}>
                <article
                  className={cn(
                    "panel shine overflow-hidden transition-colors",
                    isOpen ? "border-primary/35" : "hover:border-border/90",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : cs.id)}
                    aria-expanded={isOpen}
                    aria-controls={`cs-${cs.id}`}
                    className="flex w-full items-start gap-4 p-5 text-left sm:items-center sm:gap-6 sm:p-6"
                  >
                    <span className="mono-label mt-1 shrink-0 sm:mt-0">{cs.index}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold sm:text-xl">{cs.title}</h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.6875rem] text-muted-foreground">
                        <span>{cs.from}</span>
                        <ArrowRight className="size-3 text-primary" aria-hidden="true" />
                        <span className="text-foreground/85">{cs.to}</span>
                      </div>
                      <p className="mt-2.5 text-sm font-medium text-primary">{cs.headline}</p>
                    </div>
                    <span
                      className={cn(
                        "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border transition-colors",
                        isOpen ? "border-primary/40 text-primary" : "border-border text-muted-foreground",
                      )}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>

                  <div
                    id={`cs-${cs.id}`}
                    hidden={!isOpen}
                    className="grid gap-6 border-t border-border/80 bg-background/30 p-5 sm:grid-cols-3 sm:p-6"
                  >
                    <Detail label="context" body={cs.context} />
                    <Detail label="what I did" body={cs.action} />
                    <Detail label="outcome" body={cs.outcome} accent />
                    <div className="flex flex-wrap gap-1.5 sm:col-span-3">
                      {cs.tech.map((t) => (
                        <span key={t} className="rounded border border-border px-2 py-0.5 font-mono text-[0.625rem] text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                    {cs.href ? (
                      <a
                        href={cs.href}
                        className="inline-flex w-fit items-center gap-2 rounded-md border border-primary/35 bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20 sm:col-span-3"
                      >
                        View 3D case study
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Detail({ label, body, accent }: { label: string; body: string; accent?: boolean }) {
  return (
    <div>
      <p className="mono-label">{label}</p>
      <p className={cn("mt-2 text-sm leading-relaxed", accent ? "text-foreground/95" : "text-muted-foreground")}>{body}</p>
    </div>
  );
}
