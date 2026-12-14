import { Fragment, useRef } from "react";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { useInView, useReducedMotion, useScrollFrame } from "../../lib/hooks";
import { clamp, cn } from "../../lib/utils";
import { Section } from "../ui/section";
import { Photo } from "../ui/photo";
import { ArrowRight } from "../icons";

/* «Кто мы»: фото разлетаются вокруг заголовка с параллаксом, текст проявляется по словам при прокрутке. */

const LAYOUT = [
  { pos: "left-[3%] top-[12%]", w: "w-[14%]", ratio: "aspect-[3/4]", speed: -60 },
  { pos: "left-[20%] top-[2%]", w: "w-[9%]", ratio: "aspect-[4/5]", speed: 40 },
  { pos: "left-[10%] bottom-[4%]", w: "w-[10%]", ratio: "aspect-square", speed: -30 },
  { pos: "right-[3%] top-[8%]", w: "w-[17%]", ratio: "aspect-[4/5]", speed: 70 },
  { pos: "right-[23%] top-[26%]", w: "w-[8%]", ratio: "aspect-[4/5]", speed: -50 },
  { pos: "right-[11%] bottom-[2%]", w: "w-[12%]", ratio: "aspect-[4/3]", speed: 30 },
];

function ScrollFillText({ text }: { text: string }) {
  const words = text.split(/\s+/);
  return (
    <p className="text-[17px] leading-relaxed text-pretty md:text-xl md:leading-relaxed">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span
              data-w={i}
              data-n={words.length}
              className="transition-opacity duration-150"
              style={{ opacity: 0.2 }}
            >
              {w}
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </p>
  );
}

export function About() {
  const t = useT();
  const { about } = site;
  const rootRef = useRef<HTMLDivElement>(null);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inView = useInView(rootRef, { threshold: 0.1 });
  const reduced = useReducedMotion();

  useScrollFrame(rootRef, () => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = reduced ? 1 : clamp((vh - r.top) / (vh + r.height));
    // слова
    const fill = clamp((progress - 0.25) / 0.35);
    el.querySelectorAll<HTMLElement>("[data-w]").forEach((w) => {
      const o = String(+(0.2 + clamp(fill * Number(w.dataset.n) - Number(w.dataset.w)) * 0.8).toFixed(3));
      if (w.style.opacity !== o) w.style.opacity = o;
    });
    // параллакс фото
    const shift = reduced ? 0 : progress - 0.5;
    floatRefs.current.forEach((f, i) => {
      if (f) f.style.transform = `translateY(${(shift * LAYOUT[i].speed).toFixed(2)}px)`;
    });
  });

  const tile = (src: string, i: number, extra = "") => (
    <div
      className={cn(
        "overflow-hidden rounded-xl shadow-[0_18px_40px_-22px_rgb(0_0_0/0.45)] transition-[opacity,scale] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
        inView ? "scale-100 opacity-100" : "scale-90 opacity-0",
        extra,
      )}
      style={{ transitionDelay: `${150 + i * 110}ms` }}
    >
      <Photo src={src} />
    </div>
  );

  const content = (
    <div className="relative z-10 mx-auto flex max-w-[30rem] flex-col items-center gap-5 text-center">
      <h2 className="font-display text-[44px] leading-none font-semibold tracking-tight md:text-7xl">{t(about.title)}</h2>
      <ScrollFillText text={t(about.text)} />
      <a
        href={about.linkHref}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold shadow-sm transition-colors hover:bg-muted"
      >
        {t(about.link)}
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </div>
  );

  const p = about.photos;
  return (
    <Section
      id="about"
      name="Кто мы"
      source="Scattered About + Scroll Fill Headline"
      className="overflow-hidden bg-background px-4 py-20 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <div ref={rootRef} className="relative">
          <div className="relative hidden h-[760px] items-center justify-center md:flex">
            {p.slice(0, 6).map((src, i) => (
              <div
                key={i}
                ref={(el) => {
                  floatRefs.current[i] = el;
                }}
                className={cn("absolute", LAYOUT[i].pos, LAYOUT[i].w)}
              >
                {tile(src, i, LAYOUT[i].ratio)}
              </div>
            ))}
            {content}
          </div>
          <div className="flex flex-col gap-10 md:hidden">
            <div className="flex items-end justify-between gap-3 px-2">
              {tile(p[0], 0, "aspect-[3/4] w-[30%] -translate-y-3")}
              {tile(p[1], 1, "aspect-[4/5] w-[22%] translate-y-4")}
              {tile(p[3], 2, "aspect-[4/5] w-[34%]")}
            </div>
            {content}
            <div className="flex items-start justify-between gap-3 px-2">
              {tile(p[2], 3, "aspect-square w-[26%] translate-y-3")}
              {tile(p[4], 4, "aspect-[4/5] w-[20%] -translate-y-2")}
              {tile(p[5], 5, "aspect-[4/3] w-[38%] translate-y-5")}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
