import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  className,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  className?: string;
}) {
  return (
    <Reveal variant="left" className={cn("max-w-2xl", className)}>
      <div id={id}>
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
          <span className="mono-label text-primary/90">{eyebrow}</span>
        </div>
        <h2 className="mt-4 text-3xl leading-[1.1] font-semibold sm:text-4xl">{title}</h2>
        {lead ? <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{lead}</p> : null}
      </div>
    </Reveal>
  );
}