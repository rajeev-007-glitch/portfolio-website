import { useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { Parallax, Tilt } from "./effects";
import { cn } from "@/lib/utils";

type Layer = {
  id: string;
  label: string;
  nodes: string[];
  detail: string;
};

const layers: Layer[] = [
  { id: "cloud", label: "Cloud", nodes: ["AWS", "Azure", "GCP"], detail: "Terraform-managed AWS infrastructure across every environment." },
  { id: "platform", label: "Platform", nodes: ["EKS", "Terraform", "GitLab CI"], detail: "5 EKS clusters, IaC and standardized pipelines." },
  { id: "workloads", label: "Workloads", nodes: ["Containers", "Lambda", "RDS"], detail: "Containerized and serverless workloads, migrated off legacy EC2." },
  { id: "observability", label: "Observability", nodes: ["Prometheus", "Loki", "Tempo"], detail: "Metrics, logs and traces unified in Grafana." },
  { id: "developers", label: "Developers", nodes: ["SDKs", "Slack AI", "Incident Mgmt"], detail: "Internal tooling that keeps dev teams unblocked." },
];

export function Hero() {
  const [active, setActive] = useState<string>("platform");
  const activeLayer: Layer = layers.find((l) => l.id === active) ?? layers[0]!;

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-16">
      <div className="grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_60%_at_50%_0%,black,transparent)]" aria-hidden="true" />
      <div
        className="aurora pointer-events-none absolute -top-40 left-1/2 size-[38rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-amber), transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="aurora pointer-events-none absolute top-24 -right-24 size-[26rem] rounded-full opacity-20 blur-3xl [animation-delay:-6s]"
        style={{ background: "radial-gradient(circle, var(--accent-teal), transparent 68%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5">
              <span className="relative flex size-1.5">
                <span className="pulse-node absolute inset-0 rounded-full bg-primary" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              <span className="mono-label text-[0.625rem]">Platform engineering · Hyderabad</span>
            </div>

            <h1 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Rajeev Singh
              <br />
              <span className="text-signal">Jadon</span>
            </h1>

            <p className="mt-5 font-display text-lg text-foreground/90 sm:text-xl">{profile.title}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              {profile.positioning}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-5 py-3 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
              >
                Get In Touch
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5 text-muted-foreground">
              <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn profile" className="transition-colors hover:text-primary">
                <Linkedin className="size-[1.15rem]" />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub profile" className="transition-colors hover:text-primary">
                <Github className="size-[1.15rem]" />
              </a>
              <span className="h-4 w-px bg-border" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-xs">
                <MapPin className="size-3.5" aria-hidden="true" /> {profile.location}
              </span>
            </div>
          </div>

          <Parallax speed={0.06}>
            <Tilt max={3}>
              <SystemDiagram active={active} setActive={setActive} activeLayer={activeLayer} />
            </Tilt>
          </Parallax>
        </div>
      </div>
    </section>
  );
}

function SystemDiagram({
  active,
  setActive,
  activeLayer,
}: {
  active: string;
  setActive: (id: string) => void;
  activeLayer: Layer;
}) {
  return (
    <div className="panel shine relative p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="mono-label">system topology</span>
        <span className="mono-label text-primary/80">live</span>
      </div>

      <ul className="mt-4 space-y-1.5">
        {layers.map((layer, i) => {
          const isActive = layer.id === active;
          return (
            <li key={layer.id}>
              <button
                type="button"
                onClick={() => setActive(layer.id)}
                onMouseEnter={() => setActive(layer.id)}
                onFocus={() => setActive(layer.id)}
                aria-pressed={isActive}
                className={cn(
                  "group relative w-full rounded-md border px-3.5 py-3 text-left transition-all duration-300",
                  isActive
                    ? "border-primary/45 bg-primary/[0.07] glow-ring"
                    : "border-border/70 bg-surface/40 hover:border-border",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "size-1.5 rounded-full transition-colors",
                        isActive ? "bg-primary" : "bg-muted-foreground/40",
                      )}
                      aria-hidden="true"
                    />
                    <span className={cn("font-display text-sm font-medium", isActive ? "text-primary" : "text-foreground/85")}>
                      {layer.label}
                    </span>
                  </span>
                  <span className="mono-label text-[0.625rem]">L{i + 1}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {layer.nodes.map((n) => (
                    <span
                      key={n}
                      className={cn(
                        "rounded border px-1.5 py-0.5 font-mono text-[0.625rem] transition-colors",
                        isActive ? "border-primary/30 text-primary/90" : "border-border/70 text-muted-foreground",
                      )}
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </button>
              {i < layers.length - 1 ? (
                <svg viewBox="0 0 4 14" className="ml-6 h-3.5 w-1 text-primary/45" aria-hidden="true" preserveAspectRatio="none">
                  <line x1="2" y1="0" x2="2" y2="14" stroke="currentColor" strokeWidth="1" className="flow-line" />
                </svg>
              ) : null}
            </li>
          );
        })}
      </ul>

      <p aria-live="polite" className="hairline-top mt-4 pt-3 text-xs leading-relaxed text-muted-foreground">
        {activeLayer.detail}
      </p>
    </div>
  );
}