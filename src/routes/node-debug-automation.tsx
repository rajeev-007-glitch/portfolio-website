import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Boxes,
  CheckCircle2,
  Clock3,
  Cloud,
  Database,
  FileArchive,
  Gauge,
  Layers3,
  LockKeyhole,
  RadioTower,
  RotateCcw,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const title = "Alert-Driven Kubernetes Node Debug Automation";
const description =
  "A client-safe, 3D walkthrough of an incident-response automation that turns log alerts into node diagnostic bundles.";

export const Route = createFileRoute("/node-debug-automation")({
  component: NodeDebugAutomation,
  head: () => ({
    meta: [
      { title: `${title} - Rajeev Singh Jadon` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/node-debug-automation" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/node-debug-automation" }],
  }),
});

const steps = [
  {
    id: "signal",
    label: "Signal",
    title: "A log-derived alert catches a node-level failure symptom.",
    body: "Workloads begin failing cloud API calls because one Kubernetes node has drifted from trusted time. The alert starts from application logs, but the evidence needed for root cause analysis lives on the node.",
    icon: AlertTriangle,
    tech: ["Loki", "Grafana", "Kubernetes logs"],
  },
  {
    id: "context",
    label: "Context",
    title: "The log pipeline promotes node_name into structured alert context.",
    body: "Instead of asking the on-call engineer to read raw log lines, the pipeline attaches the Kubernetes node name as a bounded label. The alert can now group by the exact node that needs collection.",
    icon: RadioTower,
    tech: ["Alloy relabeling", "node_name", "low cardinality"],
  },
  {
    id: "relay",
    label: "Relay",
    title: "A small webhook relay validates the alert and queues the work.",
    body: "The relay rejects bad secrets, ignores non-firing alerts, extracts the affected node, and sends a compact task to a queue. Alert delivery stays fast even if the collector needs more time.",
    icon: LockKeyhole,
    tech: ["Python", "Webhook", "Queue"],
  },
  {
    id: "scale",
    label: "Scale",
    title: "KEDA starts an orchestrator job only when a collection task exists.",
    body: "The platform stays idle during normal operation. When queue depth rises, a Kubernetes job starts, receives the message, checks cooldown state, and prepares the diagnostic run.",
    icon: Gauge,
    tech: ["KEDA", "ScaledJob", "IRSA"],
  },
  {
    id: "collect",
    label: "Collect",
    title: "A short-lived privileged debug pod collects host evidence.",
    body: "The orchestrator itself stays unprivileged. It creates a node-pinned debug pod for the specific host, reuses the proven diagnostic script, gathers system logs and reports, then tears the pod down.",
    icon: Boxes,
    tech: ["kubectl", "debug pod", "RBAC"],
  },
  {
    id: "store",
    label: "Store",
    title: "The bundle lands in object storage with retries and failure alarms.",
    body: "Successful runs upload a zip and refresh a cooldown marker. Failed runs leave the queue message for retry, then move to a DLQ that pages through the existing alerting path.",
    icon: FileArchive,
    tech: ["Object storage", "Cooldown", "DLQ"],
  },
];

const confidentialItems = [
  "Client names",
  "Internal domains",
  "Account IDs",
  "Bucket names",
  "Ticket numbers",
  "Real node names",
];

function NodeDebugAutomation() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % steps.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const activeStep = steps[active];
  const ActiveIcon = activeStep.icon;

  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <ProjectNav />
      <main>
        <section className="project-grid relative min-h-screen overflow-hidden px-5 pt-28 pb-16 sm:px-8 lg:pt-32">
          <div className="absolute inset-0 grid-field opacity-50" aria-hidden="true" />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative z-10">
              <p className="mono-label">client-safe case study</p>
              <h1 className="mt-5 max-w-4xl font-display text-4xl leading-tight font-semibold sm:text-6xl">
                Alert-driven Kubernetes node debug automation.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                I turned a manual, time-sensitive diagnostic process into an event-driven reliability workflow that collects node evidence while it is still fresh.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#walkthrough"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
                >
                  Walk Through
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#article"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/70 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40"
                >
                  Read Article
                  <FileArchive className="size-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
                <Metric value="0" label="manual commands after alert" />
                <Metric value="2h" label="per-node cooldown window" />
                <Metric value="3x" label="retry budget before DLQ" />
              </div>
            </div>
            <AutomationScene active={active} />
          </div>
        </section>

        <section id="walkthrough" className="relative scroll-mt-20 px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="mono-label">step by step</p>
              <h2 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">From alert noise to evidence bundle.</h2>
            </div>
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
              <div className="space-y-2">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={active === index}
                      className={cn(
                        "group flex w-full items-center gap-4 rounded-md border p-4 text-left transition",
                        active === index
                          ? "border-primary/45 bg-primary/10 text-foreground"
                          : "border-border bg-surface/35 text-muted-foreground hover:border-border/90 hover:bg-surface/60",
                      )}
                    >
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-current/20">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-xs uppercase tracking-[0.16em]">{step.label}</span>
                        <span className="mt-1 block text-sm leading-5">{step.title}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <article className="panel overflow-hidden">
                <div className="border-b border-border p-6 sm:p-8">
                  <div className="flex items-center gap-3 text-primary">
                    <ActiveIcon className="size-6" aria-hidden="true" />
                    <span className="mono-label text-primary">0{active + 1} / 06</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold sm:text-4xl">{activeStep.title}</h3>
                  <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">{activeStep.body}</p>
                </div>
                <div className="grid gap-6 p-6 sm:grid-cols-[1fr_0.9fr] sm:p-8">
                  <StepDiagram active={active} />
                  <div>
                    <p className="mono-label">technologies and controls</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeStep.tech.map((item) => (
                        <span key={item} className="rounded border border-border bg-background/40 px-2.5 py-1 font-mono text-xs text-muted-foreground">
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground">
                      <Control icon={ShieldCheck} text="Least-privilege access: the orchestrator and debug pod have separate responsibilities." />
                      <Control icon={RotateCcw} text="Retry path: failed collections are retried through the queue before alerting from the DLQ." />
                      <Control icon={Clock3} text="Cooldown path: repeated alerts for the same node skip duplicate privileged collection." />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="article" className="scroll-mt-20 px-5 py-20 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mono-label">public article angle</p>
              <h2 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">What this showcases without exposing the client.</h2>
            </div>
            <div className="grid gap-6">
              <ArticleBlock
                title="The engineering story"
                body="A log alert was useful, but it did not automatically preserve the host-level evidence needed for investigation. The solution converts that alert into a scoped, observable collection workflow."
              />
              <ArticleBlock
                title="The reliability story"
                body="The design uses queueing, retries, a dead-letter queue, cooldown markers, short-lived privileged pods, and explicit failure alarms so automation does not become silent operational risk."
              />
              <ArticleBlock
                title="The privacy boundary"
                body="The public version keeps the architecture, tradeoffs, and outcomes, while removing private identifiers that could reveal the client environment."
              />
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl border-y border-border py-10">
            <p className="mono-label">redacted from public version</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {confidentialItems.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md border border-border bg-surface/35 p-4">
                  <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function ProjectNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Project">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Portfolio
        </a>
        <div className="hidden items-center gap-1 sm:flex">
          <a href="#walkthrough" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground">
            Walkthrough
          </a>
          <a href="#article" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground">
            Article
          </a>
        </div>
      </nav>
    </header>
  );
}

function AutomationScene({ active }: { active: number }) {
  const nodes = useMemo(
    () => [
      { label: "logs", icon: Activity, x: 4, y: 30, z: 0 },
      { label: "alert", icon: AlertTriangle, x: 21, y: 16, z: 1 },
      { label: "relay", icon: LockKeyhole, x: 42, y: 27, z: 2 },
      { label: "queue", icon: Database, x: 61, y: 14, z: 3 },
      { label: "job", icon: Workflow, x: 76, y: 34, z: 4 },
      { label: "bundle", icon: Cloud, x: 58, y: 64, z: 5 },
    ],
    [],
  );

  return (
    <div className="relative z-10 min-h-[460px] lg:min-h-[620px]" aria-label="3D automation architecture scene">
      <div className="scene-orbit">
        <div className="scene-plane scene-plane-back" />
        <div className="scene-plane scene-plane-mid" />
        <div className="scene-plane scene-plane-front" />
        <svg className="scene-lines" viewBox="0 0 100 82" aria-hidden="true">
          <path d="M8 34 C18 16 31 16 42 30 S55 36 62 17 S76 22 80 37 S72 62 61 67" />
        </svg>
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isActive = index === active;
          return (
            <div
              key={node.label}
              className={cn("scene-node", isActive && "scene-node-active")}
              style={{ left: `${node.x}%`, top: `${node.y}%`, transform: `translateZ(${node.z * 18 + 34}px)` }}
            >
              <Icon className="size-5" aria-hidden="true" />
              <span>{node.label}</span>
            </div>
          );
        })}
        <div className="scene-core">
          <Layers3 className="size-10" aria-hidden="true" />
          <span>node diagnostics</span>
        </div>
      </div>
    </div>
  );
}

function StepDiagram({ active }: { active: number }) {
  return (
    <div className="step-diagram">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div
            key={step.id}
            className={cn(
              "step-chip",
              index < active && "step-chip-done",
              index === active && "step-chip-active",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            <span>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-md border border-border bg-surface/45 p-4">
      <p className="font-display text-2xl font-semibold text-primary">{value}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{label}</p>
    </div>
  );
}

function Control({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}

function ArticleBlock({ title, body }: { title: string; body: string }) {
  return (
    <article className="panel p-6">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p>
    </article>
  );
}
