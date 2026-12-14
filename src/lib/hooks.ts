import { useEffect, useRef, useState, type RefObject } from "react";

/** true, как только элемент один раз попал в экран. */
export function useInView(
  ref: RefObject<Element | null>,
  { threshold = 0.2, rootMargin = "0px" }: { threshold?: number; rootMargin?: string } = {},
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, inView, threshold, rootMargin]);
  return inView;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/**
 * Вызывает frame() не чаще раза за кадр при прокрутке и ресайзе, но только пока
 * элемент рядом с экраном. Стили пишутся прямо в DOM, без перерисовки React —
 * поэтому прокрутка остаётся плавной даже на слабых телефонах.
 */
export function useScrollFrame(
  ref: RefObject<Element | null>,
  frame: () => void,
  { enabled = true, margin = "200px" }: { enabled?: boolean; margin?: string } = {},
) {
  const frameRef = useRef(frame);
  frameRef.current = frame;
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let raf = 0;
    let near = true;
    const run = () => {
      raf = 0;
      frameRef.current();
    };
    const schedule = () => {
      if (near && !raf) raf = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        // последний кадр при выходе, чтобы значения дошли до края (0 или 1)
        if (!raf) raf = requestAnimationFrame(run);
      },
      { rootMargin: `${margin} 0px` },
    );
    io.observe(el);
    run();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, enabled, margin]);
}
