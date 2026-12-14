import { Fragment, useRef } from "react";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { useReducedMotion, useScrollFrame } from "../../lib/hooks";
import { clamp, cn } from "../../lib/utils";
import { Section } from "../ui/section";
import { Glow } from "../ui/glow";
import { PhotoPlaceholder } from "../ui/photo";

/*
 * «Как проходит обучение»: таймлайн заполняется при прокрутке, фото раскрываются
 * из маски, заголовки шагов проявляются по словам. Все значения пишутся прямо
 * в стили элементов (без перерисовки React) — поэтому прокрутка не дёргается.
 */

const DOT_BASE =
  "absolute top-0 left-5 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border text-sm font-bold transition-all duration-500 md:top-1/2 md:left-1/2 md:size-12 md:-translate-y-1/2";
const DOT_ON = cn(DOT_BASE, "scale-110 border-inverse-foreground bg-inverse-foreground text-inverse shadow-[0_0_18px_3px_rgb(var(--glow)/0.35)]");
const DOT_OFF = cn(DOT_BASE, "border-inverse-foreground/25 bg-inverse text-inverse-foreground/60");

type StepEls = {
  dot: HTMLSpanElement | null;
  media: HTMLDivElement | null;
  zoom: HTMLDivElement | null;
  body: HTMLDivElement | null;
  title: HTMLHeadingElement | null;
  on?: boolean;
};

export function Process() {
  const t = useT();
  const { process } = site;
  const steps = process.steps;
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const els = useRef<StepEls[]>(steps.map(() => ({ dot: null, media: null, zoom: null, body: null, title: null })));
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduced = useReducedMotion();

  useScrollFrame(listRef, () => {
    const vh = window.innerHeight;
    const list = listRef.current;
    if (list && lineRef.current) {
      const r = list.getBoundingClientRect();
      const n = reduced ? 1 : clamp((vh * 0.5 - r.top) / r.height);
      lineRef.current.style.height = `${n * 100}%`;
    }
    itemRefs.current.forEach((li, i) => {
      const e = els.current[i];
      if (!li || !e) return;
      const s = reduced ? 1 : clamp((vh * 0.72 - li.getBoundingClientRect().top) / (vh * 0.36));
      const on = s > 0.02;
      if (on !== e.on) {
        e.on = on;
        if (e.dot) e.dot.className = on ? DOT_ON : DOT_OFF;
        if (e.media) e.media.style.boxShadow = on ? "0 30px 70px -36px rgb(var(--glow) / 0.35)" : "";
      }
      if (e.media) e.media.style.clipPath = `inset(${((1 - s) * 10).toFixed(3)}% ${((1 - s) * 6).toFixed(3)}% round 28px)`;
      if (e.zoom) e.zoom.style.transform = `scale(${(1.12 - s * 0.12).toFixed(4)})`;
      if (e.body) {
        e.body.style.opacity = (0.35 + s * 0.65).toFixed(3);
        e.body.style.transform = `translateY(${((1 - s) * 24).toFixed(2)}px)`;
      }
      if (e.title) {
        const fill = clamp(s / 0.8);
        const words = e.title.querySelectorAll<HTMLElement>("[data-w]");
        words.forEach((w, k) => {
          w.style.opacity = (0.18 + clamp(fill * words.length - k) * 0.82).toFixed(3);
        });
      }
    });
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
        <header className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <h2 className="font-display text-[34px] leading-[1.08] font-semibold tracking-tight md:text-[56px]">{t(process.title)}</h2>
          <p className="max-w-md text-[15px] leading-relaxed opacity-70 md:text-base">{t(process.subtitle)}</p>
        </header>
        <ol ref={listRef} className="relative mt-14 md:mt-24">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[2px] -translate-x-1/2 rounded-full bg-inverse-foreground/12 md:left-1/2"
          >
            <div
              ref={lineRef}
              className="w-full rounded-full bg-inverse-foreground shadow-[0_0_12px_1px_rgb(var(--glow)/0.45)]"
              style={{ height: "0%" }}
            />
          </div>
          {steps.map((step, i) => {
            const odd = i % 2 === 1;
            const words = t(step.title).split(/\s+/);
            return (
              <li
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="relative mb-20 grid gap-6 pl-14 last:mb-0 md:mb-36 md:grid-cols-2 md:items-center md:gap-24 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  ref={(el) => {
                    els.current[i].dot = el;
                  }}
                  className={DOT_OFF}
                >
                  {i + 1}
                </span>
                <div className={cn("md:pr-6", odd && "md:order-2 md:pr-0 md:pl-6")}>
                  <div
                    ref={(el) => {
                      els.current[i].media = el;
                    }}
                    className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-inverse-foreground/5 transition-shadow duration-700"
                    style={{ clipPath: "inset(10% 6% round 28px)" }}
                  >
                    <div
                      ref={(el) => {
                        els.current[i].zoom = el;
                      }}
                      className="size-full"
                      style={{ transform: "scale(1.12)" }}
                    >
                      {step.image ? (
                        <img src={step.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                      ) : (
                        <PhotoPlaceholder label={step.photo} className="bg-accent" />
                      )}
                    </div>
                  </div>
                </div>
                <div
                  ref={(el) => {
                    els.current[i].body = el;
                  }}
                  className={cn("flex flex-col gap-4", odd ? "md:order-1 md:items-end md:pr-6 md:text-right" : "md:pl-6")}
                  style={{ opacity: 0.35, transform: "translateY(24px)" }}
                >
                  <span className="rounded-full border border-inverse-foreground/20 px-3 py-1 text-xs font-semibold md:text-sm">
                    {t(process.stepLabel)} {i + 1} · {t(step.fact)}
                  </span>
                  <h3
                    ref={(el) => {
                      els.current[i].title = el;
                    }}
                    className="font-display text-[36px] leading-[1.04] font-semibold tracking-tight md:text-[56px]"
                  >
                    <span className="sr-only">{t(step.title)}</span>
                    <span aria-hidden="true">
                      {words.map((w, k) => (
                        <Fragment key={k}>
                          <span data-w={k} style={{ opacity: 0.18 }}>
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
          })}
        </ol>
      </div>
    </Section>
  );
}
