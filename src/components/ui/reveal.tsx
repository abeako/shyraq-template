import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInView, useReducedMotion } from "../../lib/hooks";
import { cn } from "../../lib/utils";

/*
 * Появление блока, когда он попадает в экран. Только transform и opacity —
 * их телефон анимирует на видеокарте, поэтому прокрутка не дёргается
 * (раньше здесь был blur, он и давал лаги).
 */
const FROM: Record<string, string> = {
  up: "translate3d(0, 40px, 0)",
  down: "translate3d(0, -40px, 0)",
  left: "translate3d(-48px, 0, 0)",
  right: "translate3d(48px, 0, 0)",
  zoom: "translate3d(0, 28px, 0) scale(0.9)",
  tilt: "translate3d(0, 56px, 0) rotate(-4deg) scale(0.94)",
  tiltR: "translate3d(0, 56px, 0) rotate(4deg) scale(0.94)",
};

export type RevealFrom = keyof typeof FROM;

export function Reveal({
  children,
  delay = 0,
  from = "up",
  duration = 800,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  from?: RevealFrom;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  const reduced = useReducedMotion();
  const inView = seen || reduced;
  return (
    <div
      ref={ref}
      className={cn("ease-[cubic-bezier(.16,1,.3,1)]", className)}
      style={{
        ...style,
        transitionProperty: "opacity, transform",
        transitionDuration: `${duration}ms`,
        transitionDelay: inView ? `${delay}ms` : "0ms",
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : FROM[from],
      }}
    >
      {children}
    </div>
  );
}
