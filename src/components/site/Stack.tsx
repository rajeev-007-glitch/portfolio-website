import { useState } from "react";
import { stack } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Tilt } from "./effects";
import { cn } from "@/lib/utils";

export function Stack() {
  const [active, setActive] = useState(stack[0]?.category ?? "");

  return (
    <section id="stack" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="technology stack" title="The tools behind the platform." />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group, i) => {
            const isActive = active === group.category;
            return (
              <Reveal key={group.category} delay={i * 65} variant="pop">
                <Tilt max={4}>
                <button
                  type="button"
                  onClick={() => setActive(group.category)}
                  onMouseEnter={() => setActive(group.category)}
                  aria-pressed={isActive}
                  className={cn(
                    "shine h-full w-full rounded-lg border p-5 text-left transition-all duration-300",
                    isActive ? "border-primary/40 bg-primary/[0.06]" : "border-border bg-surface/45 hover:border-border/90",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className={cn("font-display text-sm font-semibold", isActive && "text-primary")}>{group.category}</p>
                    <span className="mono-label text-[0.625rem]">{String(group.items.length).padStart(2, "0")}</span>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={cn(
                          "rounded border px-2 py-0.5 font-mono text-[0.625rem] transition-colors",
                          isActive ? "border-primary/30 text-foreground/90" : "border-border/80 text-muted-foreground",
                        )}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </button>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}