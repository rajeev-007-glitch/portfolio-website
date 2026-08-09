import { certifications } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Tilt } from "./effects";
import { cn } from "@/lib/utils";

export function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="aws certifications"
          title="Certified across eight AWS specializations."
          lead="Architecture, security, operations, development and AI — all on Amazon Web Services."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => {
            const primary = c.tier === "primary";
            return (
              <Reveal key={`${c.name}-${c.level}`} delay={i * 70} variant="pop" className={cn(primary && "sm:col-span-1 lg:col-span-1")}>
                <Tilt max={4}>
                <div
                  className={cn(
                    "group shine relative h-full overflow-hidden rounded-lg border p-5 transition-all duration-300",
                    primary ? "border-primary/45 bg-primary/[0.07] glow-ring" : "border-border bg-surface/45 hover:border-primary/25",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Badge primary={primary} />
                    <span className={cn("mono-label text-[0.5625rem]", primary && "text-primary/90")}>{c.level}</span>
                  </div>
                  <p className="mt-4 font-display text-base font-semibold leading-snug">{c.name}</p>
                  <p className="mt-1 font-mono text-[0.625rem] text-muted-foreground">Amazon Web Services</p>
                </div>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Badge({ primary }: { primary: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", primary ? "text-primary" : "text-muted-foreground")} fill="none" aria-hidden="true">
      <path d="M16 3l11 5.5v9c0 6.2-4.6 10.3-11 11.5C9.6 27.8 5 23.7 5 17.5v-9L16 3z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="16" cy="14" r="3.2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M12.6 19.5 11 24l5-2 5 2-1.6-4.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}