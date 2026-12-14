import { useRef, type ReactNode } from "react";
import { useInView } from "../../lib/hooks";
import { cn } from "../../lib/utils";

/** Появление снизу с расфокусом, когда блок попадает в экран. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.15 });
  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
        inView ? "translate-y-0 opacity-100 blur-0" : "translate-y-10 opacity-0 blur-[6px]",
        className,
      )}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
