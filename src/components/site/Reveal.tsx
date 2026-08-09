import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView } as const;
}

export function Reveal({
  children,
  delay = 0,
  className,
  variant = "up",
  duration = 700,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "up" | "left" | "pop";
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const name = variant === "left" ? "slide-in-left" : variant === "pop" ? "pop-in" : "rise-in";
  return (
    <div
      ref={ref}
      className={cn("transition-none", className)}
      style={
        inView
          ? { animation: `${name} ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms both` }
          : { opacity: 0 }
      }
    >
      {children}
    </div>
  );
}

/** Wraps each child in a Reveal with an incremental delay. */
export function Stagger({
  children,
  step = 80,
  start = 0,
  variant = "pop",
  className,
  itemClassName,
}: {
  children: ReactNode;
  step?: number;
  start?: number;
  variant?: "up" | "left" | "pop";
  className?: string;
  itemClassName?: string;
}) {
  const items = Children.toArray(children);
  return (
    <div className={className}>
      {items.map((child: ReactNode, i: number) => (
        <Reveal key={i} delay={start + i * step} variant={variant} {...(itemClassName ? { className: itemClassName } : {})}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}