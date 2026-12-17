import { Fragment, useRef } from "react";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { useReducedMotion, useScrollFrame } from "../../lib/hooks";
import { clamp, cn } from "../../lib/utils";
import { Section } from "../ui/section";
import { Photo } from "../ui/photo";
import { ArrowRight } from "../icons";

/*
 * «Кто мы» — полёт вверх. Экран закрепляется, заголовок «выныривает» из глубины,
 * а фото центра по очереди появляются сверху и уходят вниз, уменьшаясь, —
 * как будто мы взлетаем мимо них. Группы: 1+2, 3, 4, 5+6.
 * В кадре меняются только transform у 6 фото и opacity у слов текста,
 * поэтому даже слабый телефон держит 60 кадров.
 */

/** когда фото начинает лететь (доля прокрутки секции) */
const START = [0, 0.06, 0.2, 0.33, 0.46, 0.52];
/** сколько длится полёт одного фото */
const FLIGHT = 0.46;
/** сдвиг от центра по горизонтали (доля ширины экрана): телефон / компьютер */
const X_MOBILE = [-0.3, 0.3, -0.31, 0.3, -0.29, 0.31];
const X_DESKTOP = [-0.33, 0.31, -0.27, 0.35, -0.36, 0.26];
const TILT = [-5, 4, 3, -4, 5, -3];
const RATIO = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[4/3]", "aspect-[3/4]", "aspect-[4/3]", "aspect-[4/5]"];

const easeOut = (x: number) => 1 - (1 - x) ** 3;

function Words({ text }: { text: string }) {
  const words = text.split(/\s+/);
  return (
    <p className="text-[17px] leading-relaxed text-pretty md:text-xl md:leading-relaxed">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span data-w={i} style={{ opacity: 0.2 }}>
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
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordsRef = useRef<HTMLElement[] | null>(null);

  useScrollFrame(
    rootRef,
    () => {
      const root = rootRef.current;
      if (!root) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const r = root.getBoundingClientRect();
      // все замеры до записи стилей — без лишних пересчётов раскладки
      const hs = photoRefs.current.map((el) => el?.offsetHeight ?? 0);
      // 0 — секция только закрепилась, 1 — экран вот-вот уедет
      const p = clamp((vh * 0.35 - r.top) / (r.height - vh + vh * 0.35));
      // подлёт к секции: заголовок поднимается из глубины
      const rise = easeOut(clamp(1 - r.top / vh));

      const c = contentRef.current;
      if (c) {
        const s = 0.72 + rise * 0.28;
        const out = clamp((p - 0.9) / 0.1);
        c.style.transform = `translate3d(0, ${((1 - rise) * 70 + out * -30).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
        c.style.opacity = (0.15 + rise * 0.85).toFixed(3);
      }

      if (!wordsRef.current) wordsRef.current = Array.from(root.querySelectorAll<HTMLElement>("[data-w]"));
      const words = wordsRef.current;
      const fill = clamp((p - 0.08) / 0.55) * words.length;
      words.forEach((w, i) => {
        const o = (0.2 + clamp(fill - i) * 0.8).toFixed(2);
        if (w.style.opacity !== o) w.style.opacity = o;
      });

      const wide = vw >= 768;
      const xs = wide ? X_DESKTOP : X_MOBILE;
      photoRefs.current.forEach((el, i) => {
        if (!el) return;
        const k = clamp((p - START[i]) / FLIGHT);
        const h = hs[i];
        // сверху за краем экрана → вниз за край, по пути уменьшается (отдаляется)
        const y = -(vh / 2 + h * 0.75) + k * (vh + h * 1.4);
        const scale = 1.18 - k * 0.6;
        const x = xs[i] * vw * (1 - k * 0.22);
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(TILT[i] * (1 - k * 0.5)).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.visibility = k <= 0 || k >= 1 ? "hidden" : "visible";
      });
    },
    { enabled: !reduced },
  );

  const content = (
    <div
      ref={contentRef}
      className="relative z-10 mx-auto flex max-w-[30rem] flex-col items-center gap-5 px-5 text-center will-change-transform"
    >
      {/* мягкий белый ореол, чтобы текст читался поверх пролетающих фото */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-10%_-6%] -z-10 opacity-90"
        style={{ background: "radial-gradient(closest-side, var(--background) 45%, transparent)" }}
      />
      <h2 className="font-display text-[48px] leading-none font-semibold tracking-tight md:text-7xl">{t(about.title)}</h2>
      <Words text={t(about.text)} />
      <a
        href={about.linkHref}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold shadow-sm transition-colors hover:bg-muted"
      >
        {t(about.link)}
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </div>
  );

  const p = about.photos.slice(0, 6);

  if (reduced) {
    return (
      <Section id="about" name="Кто мы" className="bg-background px-4 py-20 md:px-10 md:py-24">
        {content}
        <div className="mx-auto mt-10 grid max-w-[900px] grid-cols-3 gap-3">
          {p.map((src, i) => (
            <div key={i} className="aspect-[4/5] overflow-hidden rounded-xl">
              <Photo src={src} />
            </div>
          ))}
        </div>
      </Section>
    );
  }

  return (
    <Section id="about" name="Кто мы" source="полёт вверх, Scroll Fill Headline" className="bg-background">
      <div ref={rootRef} className="relative h-[280svh] md:h-[300vh]">
        <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
          {p.map((src, i) => (
            <div
              key={i}
              ref={(el) => {
                photoRefs.current[i] = el;
              }}
              className={cn(
                "absolute top-1/2 left-1/2 w-[42vw] will-change-transform md:w-[min(22vw,340px)]",
                RATIO[i],
              )}
              style={{ visibility: "hidden" }}
            >
              <div className="size-full overflow-hidden rounded-2xl shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)]">
                <Photo src={src} />
              </div>
            </div>
          ))}
          {content}
        </div>
      </div>
    </Section>
  );
}
