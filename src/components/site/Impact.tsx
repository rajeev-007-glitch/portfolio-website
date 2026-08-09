import { useEffect, useState } from "react";
import { metrics } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { useInView } from "./Reveal";

function useCountUp(target: number, run: boolean, duration = 1100) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);

  return value;
}

export function Impact() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <section id="impact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="engineering impact"
          title="Measured in cost, uptime and scale."
          lead="Outcomes from platform work owned end to end — every number below is from real production migrations."
        />

        <div ref={ref} className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((m, i) => (
            <Metric key={m.label} {...m} run={inView} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({
  value,
  prefix,
  suffix,
  label,
  note,
  run,
  delay,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
  run: boolean;
  delay: number;
}) {
  const n = useCountUp(value, run);
  return (
    <div
      className="group shine relative bg-surface/70 p-6 transition-colors hover:bg-surface-raised/70 sm:p-8"
      style={run ? { animation: `rise-in 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms both` } : { opacity: 0 }}
    >
      <span className="absolute top-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" aria-hidden="true" />
      <p className="font-display text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
        {prefix}
        {n}
        <span className="text-primary">{suffix}</span>
      </p>
      <p className="mt-3 text-sm font-medium text-foreground/90">{label}</p>
      <p className="mt-1 font-mono text-[0.6875rem] text-muted-foreground">{note}</p>
    </div>
  );
}