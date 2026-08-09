import { useState } from "react";
import { AlertTriangle, Bot, CalendarClock, CheckCircle2, GaugeCircle, LayoutGrid, MessageSquare, Radio, Users } from "lucide-react";
import { incidentFlow, incidentTech } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const icons = [AlertTriangle, GaugeCircle, LayoutGrid, Users, Radio, CheckCircle2, Bot, CalendarClock];

export function IncidentPlatform() {
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState(false);
  const current = incidentFlow[step]!;

  return (
    <section className="relative py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 h-64 opacity-20 blur-3xl"
        style={{ background: "radial-gradient(50% 100% at 50% 50%, var(--accent-amber), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="flagship project"
          title="Automated Incident Management Platform"
          lead="An end-to-end incident lifecycle triggered entirely from Slack — paging, context, war room, resolution and an AI-written postmortem."
        />

        <Reveal className="mt-12">
          <div className="panel overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 px-5 py-3.5 sm:px-6">
              <span className="mono-label">incident pipeline</span>
              <div className="flex flex-wrap gap-1.5">
                {incidentTech.map((t) => (
                  <span key={t} className="rounded border border-primary/25 px-2 py-0.5 font-mono text-[0.625rem] text-primary/90">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-[1.15fr_1fr]">
              <ol className="divide-y divide-border/70 border-b border-border/70 lg:border-r lg:border-b-0">
                {incidentFlow.map((s, i) => {
                  const Icon = icons[i] ?? AlertTriangle;
                  const isActive = i === step;
                  return (
                    <li key={s.step}>
                      <button
                        type="button"
                        onClick={() => setStep(i)}
                        aria-current={isActive}
                        className={cn(
                          "flex w-full items-center gap-3.5 px-5 py-3.5 text-left transition-colors sm:px-6",
                          isActive ? "bg-primary/[0.08]" : "hover:bg-surface-raised/50",
                        )}
                      >
                        <span
                          className={cn(
                            "inline-flex size-8 shrink-0 items-center justify-center rounded-md border transition-colors",
                            isActive ? "border-primary/50 bg-primary/12 text-primary" : "border-border text-muted-foreground",
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className={cn("flex-1 text-sm font-medium", isActive ? "text-foreground" : "text-foreground/75")}>
                          {s.step}
                        </span>
                        <span className="mono-label text-[0.625rem]">{String(i + 1).padStart(2, "0")}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-col justify-between gap-6 p-5 sm:p-6">
                <div>
                  <p className="mono-label text-primary/90">step {String(step + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold">{current.step}</h3>
                  <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {current.detail}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setDetails((v) => !v)}
                    aria-expanded={details}
                    className="inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2 text-sm transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <MessageSquare className="size-4" aria-hidden="true" />
                    {details ? "Hide details" : "View details"}
                  </button>
                  {details ? (
                    <div className="mt-4 space-y-3 border-t border-border/80 pt-4 text-sm leading-relaxed text-muted-foreground">
                      <p>
                        Engineers open an incident through a Slack workflow that collects title, impacted service and severity.
                        P0/P1 automatically pages the on-call SRE team; P2/P3 proceeds without paging.
                      </p>
                      <p>
                        The platform pulls service metadata from the Port catalog, spins up a war-room channel with all owners and
                        stakeholders, and surfaces the service&apos;s Grafana dashboard plus any firing alerts for immediate context.
                      </p>
                      <p>
                        On resolution, AWS Bedrock generates a structured postmortem — timeline, root cause, MTTR, MTTD, error budget
                        impact and action items — and a review call is scheduled two weeks out. A Python service on EKS orchestrates
                        every workflow and persists incident data, metrics and audit trails in PostgreSQL.
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}