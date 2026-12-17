import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { site, type Result } from "../../site.config";
import { useReducedMotion } from "../../lib/hooks";
import { cn, waLink } from "../../lib/utils";
import { Section, SectionHeader } from "../ui/section";
import { Glow } from "../ui/glow";
import { ButtonLink } from "../ui/button";
import { Reveal } from "../ui/reveal";
import { ArrowRight, GraduationCap, Play, Quote, TrendingUp, User, X } from "../icons";

/*
 * Card Deal: карточки лежат колодой в центре и «раздаются» по сетке, когда секция
 * доходит до середины экрана. На телефоне (одна колонка) каждая карточка
 * влетает сбоку сама по себе.
 */

const TILTS = [-9, 6, -4, 8, -6, 4, -7, 5];

function onceInView(el: Element, cb: () => void, rootMargin: string) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        cb();
        io.disconnect();
      }
    },
    { rootMargin, threshold: 0 },
  );
  io.observe(el);
  return () => io.disconnect();
}

function CardDeal({ count, render, className }: { count: number; render: (i: number) => ReactNode; className?: string }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<"deck" | "single">("deck");
  const [offsets, setOffsets] = useState<{ x: number; y: number }[]>([]);
  const [dealt, setDealt] = useState<boolean[]>(() => Array(count).fill(false));

  useLayoutEffect(() => {
    const measure = () => {
      const g = gridRef.current;
      if (!g) return;
      const cols = getComputedStyle(g).gridTemplateColumns.split(" ").filter(Boolean).length;
      setMode(cols > 1 ? "deck" : "single");
      const cx = g.offsetWidth / 2;
      const cy = Math.min(g.offsetHeight, 900) / 2 + 60;
      setOffsets(
        cellRefs.current.map((c) =>
          c ? { x: cx - (c.offsetLeft + c.offsetWidth / 2), y: cy - (c.offsetTop + c.offsetHeight / 2) } : { x: 0, y: 0 },
        ),
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [count]);

  useEffect(() => {
    if (reduced) {
      setDealt(Array(count).fill(true));
      return;
    }
    if (mode === "deck") {
      const g = gridRef.current;
      return g ? onceInView(g, () => setDealt(Array(count).fill(true)), "0px 0px -45% 0px") : undefined;
    }
    const offs = cellRefs.current.map((c, i) =>
      c ? onceInView(c, () => setDealt((d) => d.map((v, k) => (k === i ? true : v))), "0px 0px -15% 0px") : () => {},
    );
    return () => offs.forEach((off) => off());
  }, [mode, count, reduced]);

  return (
    <div ref={gridRef} className={cn("relative grid grid-cols-2 gap-3 sm:gap-5 md:gap-7 lg:grid-cols-3", className)}>
      {Array.from({ length: count }, (_, i) => {
        const o = offsets[i] ?? { x: 0, y: 0 };
        const tilt = TILTS[i % TILTS.length];
        const style: CSSProperties = dealt[i]
          ? { transform: "none", opacity: 1, transitionDelay: mode === "deck" ? `${i * 130}ms` : "0ms" }
          : mode === "deck"
            ? { transform: `translate(${o.x}px, ${o.y}px) rotate(${tilt}deg) scale(0.82)`, opacity: 1, zIndex: count - i }
            : { transform: `translate(55%, 70px) rotate(${tilt}deg)`, opacity: 0 };
        return (
          <div
            key={i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            className="relative transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(.16,1,.3,1)] will-change-transform"
            style={style}
          >
            {render(i)}
          </div>
        );
      })}
    </div>
  );
}

const num = (s: string) => Number(s.replace(",", "."));
function growth(r: Result) {
  const a = num(r.from);
  const b = num(r.score);
  if (Number.isNaN(a) || Number.isNaN(b) || r.from === "") return null;
  const d = +(b - a).toFixed(1);
  return d > 0 ? d : null;
}
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function StudentPhoto({ r, className }: { r: Result; className?: string }) {
  if (r.photo) return <img src={r.photo} alt={r.name} loading="lazy" className={cn("size-full object-cover", className)} />;
  return (
    <div
      role="img"
      aria-label={`Фото: ${r.name}`}
      className={cn(
        "relative flex size-full items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_30%_15%,var(--card)_0%,var(--accent)_55%,var(--secondary)_100%)]",
        className,
      )}
    >
      <User className="absolute bottom-[-6%] size-[78%] text-foreground/10" strokeWidth={1} aria-hidden="true" />
      <span className="relative font-display text-4xl font-semibold text-foreground/25 sm:text-6xl">{initials(r.name)}</span>
    </div>
  );
}

function ResultCard({ r, onOpen }: { r: Result; onOpen: () => void }) {
  const g = growth(r);
  const { ui } = site;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group block w-full overflow-hidden rounded-[28px] bg-card text-left glow-panel transition-transform duration-300 hover:-translate-y-1.5 active:scale-[0.98]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <StudentPhoto r={r} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white/85 px-2 py-1 text-[11px] font-bold text-[#141414] sm:top-4 sm:left-4 sm:px-3 sm:py-1.5 sm:text-xs">
          {r.exam}
        </span>
        {g ? (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#141414]/80 px-2 py-1 text-[11px] font-bold text-white sm:top-4 sm:right-4 sm:px-3 sm:py-1.5 sm:text-xs">
            <TrendingUp className="size-3.5" aria-hidden="true" />+{g}
            <span className="hidden sm:inline">{r.unit ? ` ${r.unit}` : ""}</span>
          </span>
        ) : null}
        {r.video ? (
          <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#141414] shadow-xl transition-transform group-hover:scale-110 sm:size-16">
            <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
          </span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
          <p className="flex items-end gap-2">
            <span className="font-display text-[34px] leading-none font-semibold tracking-tight sm:text-[56px]">{r.score}</span>
            <span className="pb-1 text-xs opacity-80 sm:pb-1.5 sm:text-sm">
              {ui.scoreOf} {r.max}
            </span>
          </p>
          <p className="mt-2 text-sm leading-tight font-semibold sm:mt-3 sm:text-lg">{r.name}</p>
          <p className="truncate text-xs opacity-80 sm:text-sm">{r.school}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-3 sm:p-5">
        <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-muted sm:flex">
          <GraduationCap className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold sm:text-[15px]">{r.admitted}</span>
          <span className="hidden truncate text-xs text-muted-foreground sm:block">
            {r.program ? `${r.program} · ` : ""}
            {ui.graduate} {r.year}
          </span>
        </span>
        <span className="hidden shrink-0 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-foreground sm:inline">{ui.story}</span>
        <ArrowRight className="size-4 shrink-0 text-muted-foreground sm:hidden" aria-hidden="true" />
      </div>
    </button>
  );
}

function StoryModal({ r, onClose }: { r: Result | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!r) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => {
      setShown(true);
      closeRef.current?.focus();
    });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      setShown(false);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [r, onClose]);

  if (!r) return null;
  const g = growth(r);
  const { center, whatsappDefaultMessage, ui } = site;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 transition-opacity duration-300 sm:p-6",
        shown ? "opacity-100" : "opacity-0",
      )}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "relative grid max-h-[78svh] w-full max-w-[420px] overflow-y-auto overscroll-contain rounded-[28px] bg-card shadow-2xl transition-[transform,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:max-h-[92svh] md:max-w-[980px] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:rounded-[32px]",
          shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-90 opacity-0",
        )}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full bg-background/90 shadow-md transition-colors hover:bg-muted md:top-4 md:right-4"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <div className="hidden p-4 md:block">
          <div className="relative overflow-hidden rounded-[24px] bg-muted p-2 glow-panel">
            <div className="aspect-[4/5] overflow-hidden rounded-[18px]">
              {r.video ? (
                <video src={r.video} poster={r.photo} controls playsInline preload="metadata" className="size-full bg-black object-cover" />
              ) : (
                <StudentPhoto r={r} />
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 p-5 md:gap-6 md:px-8 md:py-10 md:pr-12">
          <div className="flex flex-wrap gap-2 pr-12">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">{r.exam}</span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
              {ui.graduateCap} {r.year}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {/* на телефоне вместо большого фото — маленький кружок рядом с именем */}
            <div className="size-16 shrink-0 overflow-hidden rounded-2xl md:hidden">
              {r.video ? (
                <video src={r.video} poster={r.photo} controls playsInline preload="metadata" className="size-full bg-black object-cover" />
              ) : (
                <StudentPhoto r={r} className="[&>span]:text-2xl" />
              )}
            </div>
            <div className="min-w-0">
              <h3 id={titleId} className="font-display text-[24px] leading-[1.05] font-semibold tracking-tight md:text-[44px]">
                {r.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground md:text-base">{r.school}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-muted p-2">
            <div className="rounded-xl p-3">
              <p className="text-xs text-muted-foreground">{ui.storyDiagnostics}</p>
              <p className="mt-1 text-xl font-semibold md:text-2xl">{r.from || "—"}</p>
            </div>
            <div className="rounded-xl bg-card p-3 shadow-sm">
              <p className="text-xs text-muted-foreground">{ui.storyExam}</p>
              <p className="mt-1 text-xl font-semibold md:text-2xl">
                {r.score}
                <span className="text-sm font-normal text-muted-foreground"> / {r.max}</span>
              </p>
            </div>
            <div className="rounded-xl p-3">
              <p className="text-xs text-muted-foreground">{ui.storyGrowth}</p>
              <p className="mt-1 text-xl font-semibold md:text-2xl">{g ? `+${g}` : "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold">{r.admitted}</p>
              <p className="text-sm text-muted-foreground">
                {[r.program, r.subjects && `${ui.storySubjects} ${r.subjects}`].filter(Boolean).join(" · ")}
              </p>
            </div>
          </div>
          <blockquote className="relative rounded-2xl border border-border p-4 pt-6 md:p-5 md:pt-7">
            <Quote className="absolute -top-3 left-5 size-6 rounded-full bg-card p-1 text-muted-foreground" aria-hidden="true" />
            <p className="font-display text-base leading-relaxed italic md:text-xl">{r.story}</p>
          </blockquote>
          <ButtonLink href={waLink(center.whatsapp, whatsappDefaultMessage)} external className="self-start">
            {ui.storyCta}
            <ArrowRight aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function Results() {
  const { results } = site;
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  if (!results.items.length) return null;
  return (
    <Section
      id="results"
      name="Результаты учеников"
      source="Card Deal"
      note="Скрыта без данных"
      className="isolate overflow-x-clip bg-background px-5 py-16 md:px-20 md:py-28"
    >
      <Glow className="top-[18%] left-[-12%]" />
      <Glow className="right-[-14%] bottom-[2%]" strength={0.15} />
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 md:gap-14">
        <Reveal from="zoom">
          <SectionHeader title={results.title} subtitle={results.subtitle} />
        </Reveal>
        <CardDeal count={results.items.length} render={(i) => <ResultCard r={results.items[i]} onOpen={() => setOpen(i)} />} />
      </div>
      <StoryModal r={open === null ? null : results.items[open]} onClose={close} />
    </Section>
  );
}
