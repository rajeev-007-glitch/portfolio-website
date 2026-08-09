import { education } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";

const pipeline = ["Application", "Instrumentation SDK", "Metrics + Logs + Traces", "Grafana"];

export function SdkAndEducation() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <Reveal>
            <div className="panel h-full p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
                <span className="mono-label text-primary/90">open source tooling</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">Application Instrumentation SDK</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Internal Node.js and Python packages that let dev teams add custom metrics, structured logs and trace spans out of the
                box. Standardized naming is enforced by the packages, so every service is instantly queryable in Grafana with no
                per-service configuration.
              </p>

              <ol className="mt-7 space-y-0">
                {pipeline.map((p, i) => (
                  <li key={p}>
                    <div className="flex items-center gap-3 rounded-md border border-border/80 bg-surface/50 px-4 py-3">
                      <span className="mono-label text-[0.5625rem]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-sm font-medium">{p}</span>
                    </div>
                    {i < pipeline.length - 1 ? (
                      <svg viewBox="0 0 4 16" className="ml-7 h-4 w-1 text-primary/50" preserveAspectRatio="none" aria-hidden="true">
                        <line x1="2" y1="0" x2="2" y2="16" stroke="currentColor" strokeWidth="1" className="flow-line" />
                      </svg>
                    ) : null}
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Node.js", "Python", "Prometheus", "Loki", "Tempo", "Grafana"].map((t) => (
                  <span key={t} className="rounded border border-border px-2 py-0.5 font-mono text-[0.625rem] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="panel p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
                <span className="mono-label text-primary/90">education</span>
              </div>
              <p className="mt-4 font-display text-lg font-semibold leading-snug">{education.degree}</p>
              <p className="mt-2 text-sm text-muted-foreground">{education.school}</p>
              <dl className="hairline-top mt-5 grid grid-cols-2 gap-4 pt-5">
                <div>
                  <dt className="mono-label text-[0.5625rem]">period</dt>
                  <dd className="mt-1.5 font-mono text-xs text-foreground/90">{education.period}</dd>
                </div>
                <div>
                  <dt className="mono-label text-[0.5625rem]">grade</dt>
                  <dd className="mt-1.5 font-mono text-xs text-primary">{education.grade}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}