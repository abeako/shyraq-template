import { cn } from "../../lib/utils";

/** Мягкое цветное свечение за секцией (цвет — --glow из темы). Без filter: blur — радиальный градиент и так мягкий, а blur сильно тормозит прокрутку на телефонах. */
export function Glow({ className, strength = 0.18 }: { className?: string; strength?: number }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 aspect-square w-[60vw] max-w-[820px] min-w-[360px] rounded-full",
        className,
      )}
      style={{ background: `radial-gradient(closest-side, rgb(var(--glow) / ${Math.min(strength, 0.2)}), transparent)` }}
    />
  );
}
