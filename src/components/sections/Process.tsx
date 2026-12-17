import { Fragment, useRef } from "react";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { useInView, useReducedMotion, useScrollFrame } from "../../lib/hooks";
import { clamp, cn } from "../../lib/utils";
import { Section } from "../ui/section";
import { Glow } from "../ui/glow";
import { PhotoPlaceholder } from "../ui/photo";
import { Reveal } from "../ui/reveal";

/*
 * «Как проходит обучение»: линия таймлайна растёт при прокрутке (transform, без
 * перерисовки), а каждый шаг проявляется один раз, когда доходит до экрана:
 * фото выплывает и приближается, заголовок проявляется по словам. Раньше здесь
 * в каждом кадре менялся clip-path у фото — на телефонах это и тормозило.
 */

const DOT_BASE =
  "absolute top-0 left-5 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border text-sm font-bold transition-[background-color,border-color,color,scale,box-shadow] duration-500 md:top-1/2 md:left-1/2 md:size-12 md:-translate-y-1/2";
const EASE = "ease-[cubic-bezier(.16,1,.3,1)]";

function Step({ i, step, label }: { i: number; step: (typeof site.process.steps)[number]; label: string }) {
  const t = useT();
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { threshold: 0.25, rootMargin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const on = seen || reduced;
  const odd = i % 2 === 1;
  const words = t(step.title).split(/\s+/);
  return (
    <li ref={ref} className="relative mb-20 grid gap-6 pl-14 last:mb-0 md:mb-36 md:grid-cols-2 md:items-center md:gap-24 md:pl-0">
      <span
        aria-hidden="true"
        className={cn(
          DOT_BASE,
          on
            ? "scale-110 border-inverse-foreground bg-inverse-foreground text-inverse shadow-[0_0_18px_3px_rgb(var(--glow)/0.35)]"
            : "border-inverse-foreground/25 bg-inverse text-inverse-foreground/60",
        )}
      >
        {i + 1}
      </span>
      <div className={cn("md:pr-6", odd && "md:order-2 md:pr-0 md:pl-6")}>
        <div
          className={cn(
            "relative aspect-[4/3] overflow-hidden rounded-[28px] bg-inverse-foreground/5 shadow-[0_30px_70px_-36px_rgb(var(--glow)/0.35)] transition-[opacity,transform] duration-[1100ms]",
            EASE,
            on ? "translate-y-0 scale-100 opacity-100" : "translate-y-12 scale-[0.88] opacity-0",
          )}
        >
          <div className={cn("size-full transition-transform duration-[1600ms]", EASE, on ? "scale-100" : "scale-[1.18]")}>
            {step.image ? (
              <img src={step.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            ) : (
              <PhotoPlaceholder label={step.photo} className="bg-accent" />
            )}
          </div>
        </div>
      </div>
      <div
        className={cn(
          "flex flex-col gap-4 transition-[opacity,transform] duration-[900ms] delay-150",
          EASE,
          odd ? "md:order-1 md:items-end md:pr-6 md:text-right" : "md:pl-6",
          on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-30",
        )}
      >
        <span className="rounded-full border border-inverse-foreground/20 px-3 py-1 text-xs font-semibold md:text-sm">
          {label} {i + 1} · {t(step.fact)}
        </span>
        <h3 className="font-display text-[36px] leading-[1.04] font-semibold tracking-tight md:text-[56px]">
          <span className="sr-only">{t(step.title)}</span>
          <span aria-hidden="true">
            {words.map((w, k) => (
              <Fragment key={k}>
                <span
                  className="inline-block transition-[opacity,transform] duration-700 ease-out"
                  style={{
                    opacity: on ? 1 : 0.18,
                    transform: on ? "none" : "translateY(0.25em)",
                    transitionDelay: on ? `${250 + k * 120}ms` : "0ms",
                  }}
                >
                  {w}
                </span>{" "}
              </Fragment>
            ))}
          </span>
        </h3>
        <p className="max-w-md text-[15px] leading-relaxed opacity-80 md:text-lg">{t(step.text)}</p>
      </div>
    </li>
  );
}

export function Process() {
  const t = useT();
  const { process } = site;
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useScrollFrame(listRef, () => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line) return;
    const r = list.getBoundingClientRect();
    const n = reduced ? 1 : clamp((window.innerHeight * 0.55 - r.top) / r.height);
    line.style.transform = `scaleY(${n.toFixed(4)})`;
  });

  return (
    <Section
      id="process"
      name="Как проходит обучение"
      source="таймлайн, эффект Scroll Fill Headline"
      className="isolate overflow-hidden bg-inverse px-5 pt-20 pb-28 text-inverse-foreground md:px-16 md:pt-32 md:pb-44"
    >
      <Glow className="top-[8%] left-1/2 -translate-x-1/2" strength={0.12} />
      <Glow className="bottom-[10%] left-[-20%]" strength={0.09} />
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <header className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
            <h2 className="font-display text-[34px] leading-[1.08] font-semibold tracking-tight md:text-[56px]">{t(process.title)}</h2>
            <p className="max-w-md text-[15px] leading-relaxed opacity-70 md:text-base">{t(process.subtitle)}</p>
          </header>
        </Reveal>
        <ol ref={listRef} className="relative mt-14 md:mt-24">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[2px] -translate-x-1/2 overflow-hidden rounded-full bg-inverse-foreground/12 md:left-1/2"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-top rounded-full bg-inverse-foreground will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />
          </div>
          {process.steps.map((step, i) => (
            <Step key={i} i={i} step={step} label={t(process.stepLabel)} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
