import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="experience" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="experience" title="Where the work happened." />

        <div className="relative mt-12 pl-6 sm:pl-8">
          <span className="absolute top-2 bottom-2 left-[3px] w-px bg-border sm:left-[5px]" aria-hidden="true" />
          <div className="space-y-10">
            {experience.map((job, i) => {
              const isOpen = open === job.company;
              return (
                <Reveal key={job.company} delay={i * 100}>
                  <div className="relative">
                    <span
                      className={cn(
                        "absolute top-1.5 -left-6 size-[7px] rounded-full ring-4 ring-background sm:-left-8",
                        i === 0 ? "bg-primary" : "bg-muted-foreground/60",
                      )}
                      aria-hidden="true"
                    />
                    <p className="mono-label">{job.period}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">{job.role}</h3>
                    <p className="mt-1 text-sm text-primary">
                      {job.company} <span className="text-muted-foreground">· {job.location}</span>
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{job.summary}</p>

                    <ul className="mt-4 max-w-2xl space-y-2">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : job.company)}
                      aria-expanded={isOpen}
                      aria-controls={`job-${job.company}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {isOpen ? "Show less" : "More detail"}
                      <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
                    </button>

                    <ul id={`job-${job.company}`} hidden={!isOpen} className="mt-4 max-w-2xl space-y-2 border-l border-border pl-4">
                      {job.more.map((m) => (
                        <li key={m} className="text-sm leading-relaxed text-muted-foreground">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}