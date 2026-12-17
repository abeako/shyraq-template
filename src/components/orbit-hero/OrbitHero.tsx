import { Fragment, useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";
import "./orbit-hero.css";

/*
 * Orbit Hero: заголовок, портрет и 3D-кольцо карточек, которое медленно вращается.
 * Сцена нарисована в масштабе 1440×981 и целиком масштабируется под ширину экрана.
 * Кольцо крутится только пока первый экран виден и вкладка активна — в фоне
 * анимация не тратит ни процессор, ни батарею.
 */

const STAGE_W = 1440;
const MOBILE_STAGE_W = 860;

const ICON_CLASSES = ["ic-g", "ic-p", "ic-o", "ic-b", "ic-k", "ic-t"];
const CHAT_ICON =
  '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type TileKey = "m" | "n" | "h";
/** [угол на кольце°, ширина дуги°, сдвиг по высоте px, высота px, тип, индекс карточки / ключ плитки, фон-фото] */
type Panel = [number, number, number, number, "card" | "tile" | "glass" | "drk", (number | TileKey)?, boolean?];

const PANELS: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, "card", 0, true],
  [-4.9, 29.2, 102, 74.5, "card", 1],
  [47.3, 38.9, 43.6, 74.1, "card", 2],
  [-41.5, 29.6, 86.4, 89.7, "tile", "m"],
  [44.3, 29, 157.6, 75.6, "tile", "n"],
  [-103.8, 24, -30, 92, "card", 3],
  [112.6, 20.8, -22, 90, "drk"],
  [-105.2, 21, 90.9, 73, "tile", "h"],
  [-127.3, 16, 72.5, 78, "glass"],
  [115.5, 25, 120, 70, "card", 4],
  [150, 22, -30, 92, "card", 5],
  [178, 26, 70, 84, "tile", "m"],
  [-150, 22, -25, 100, "glass"],
  [-175, 18, 150, 50, "glass"],
];

function panelHTML(p: Panel, ring: [string, string][], tiles: Record<TileKey, string>, w: string, h: number) {
  const kind = p[4];
  if (kind === "card") {
    const i = Number(p[5] ?? 0);
    const [title, sub] = ring[i % Math.max(1, ring.length)] ?? ["", ""];
    const bg = p[6]
      ? `background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(${tiles.h}) center/cover;`
      : "";
    return `<div class="pn glass" style="width:${w}px;height:${h}px;${bg}"><div class="ct"><i class="${ICON_CLASSES[i % ICON_CLASSES.length]}">${CHAT_ICON}</i><b style="top:${h / 2 - 21}px">${esc(title)}</b><small style="top:${h / 2 + 4}px">${esc(sub)}</small></div></div>`;
  }
  if (kind === "tile") {
    const key = String(p[5]) as TileKey;
    return `<div class="pn tile" style="width:${w}px;height:${h}px;background-image:url(${tiles[key]});background-position:${key === "n" ? "70% 100%" : "50% 40%"}"></div>`;
  }
  return `<div class="pn ${kind}" style="width:${w}px;height:${h}px"></div>`;
}

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const Sparkle = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="-15 -15 30 30" aria-hidden="true">
    <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="currentColor" />
  </svg>
);

const lines = (s: string) =>
  s.split("\n").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {part}
    </Fragment>
  ));

export type OrbitHeroProps = {
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  portrait?: string;
  badgeText: string;
  badgeHref: string;
  cardLeft: { title: string; text: string };
  cardRight: { title: string; text: string };
  avatars: string[];
  trust: string;
  corner: string;
  ring: [string, string][];
  tiles: Record<TileKey, string>;
  ringSeconds?: number;
  className?: string;
};

export function OrbitHero({
  titleLine1,
  titleLine2,
  subtitle,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref,
  portrait,
  badgeText,
  badgeHref,
  cardLeft,
  cardRight,
  avatars,
  trust,
  corner,
  ring,
  tiles,
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(() => typeof window === "undefined" || window.innerWidth >= 1024);
  const [noPortrait, setNoPortrait] = useState(!portrait);
  const circleId = "oh-circ-" + useId().replace(/:/g, "");

  // масштаб сцены под ширину контейнера
  useLayoutEffect(() => {
    const root = rootRef.current!;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      root.style.setProperty("--oh-s", String(w / STAGE_W));
      root.style.setProperty("--oh-m", String(w / MOBILE_STAGE_W));
      setWide(w >= 1024);
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // кольцо: собираем панели из узких полосок (так плоские карточки изгибаются по дуге) и вращаем
  useLayoutEffect(() => {
    const root = rootRef.current!;
    const spin = spinRef.current;
    if (!spin) return;
    const automated = !!navigator.webdriver || /[?&]still/.test(location.search);
    const still = automated || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.toggle("still", automated);

    const R = 339;
    // На телефоне каждая карточка — один плоский элемент: изгиб по дуге там не виден,
    // а сотни полосок в 3D и давали лаги при прокрутке.
    const STRIP_DEG = wide ? 3.4 : 360;
    const degPerSec = 360 / ringSeconds;
    const rad = Math.PI / 180;

    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode!.insertBefore(path, spin);

    const panels = PANELS.map((p) => {
      const [phi, arc, top, h] = p;
      const strips = Math.ceil(arc / STRIP_DEG);
      const step = arc / strips;
      const arcLen = R * arc * rad;
      const stripLen = arcLen / strips;
      const stripW = 2 * R * Math.sin((step * rad) / 2) + 1.2;
      const el = document.createElement("div");
      el.className = "pnl";
      const inner = panelHTML(p, ring, tiles, arcLen.toFixed(1), h);
      let html = "";
      for (let k = 0; k < strips; k++) {
        const a = phi - arc / 2 + step * (k + 0.5);
        html += `<div class="st" style="width:${stripW.toFixed(2)}px;height:${h}px;left:${(-stripW / 2).toFixed(2)}px;top:${top - h / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((step * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(k * stripLen) - (stripW - stripLen) / 2).toFixed(2)}px">${inner}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const setAngle = (deg: number) => {
      spin.style.transform = `rotateY(${deg.toFixed(2)}deg)`;
      for (const p of panels) {
        const back = Math.cos(((p.phi + deg) * Math.PI) / 180) < 0.02;
        if (back !== p.back) {
          p.back = back;
          p.el.classList.toggle("bk", back);
        }
      }
    };
    setAngle(0);
    if (still) return () => path.remove();

    let angle = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 0;
      last = now;
      angle += (dt / 1000) * degPerSec;
      setAngle(angle);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(root);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      path.remove();
    };
  }, [ringSeconds, ring, tiles, wide]);

  const scene = (
    <div className="abs scene">
      <div className="world">
        {noPortrait ? (
          <div className="man-ph" aria-hidden="true">
            <span>Портрет</span>
          </div>
        ) : (
          <img className="man" src={portrait} alt="" fetchPriority="high" decoding="async" onError={() => setNoPortrait(true)} />
        )}
        <div className="ringwrap">
          <div className="orb">
            <div className="spin" ref={spinRef} />
          </div>
        </div>
      </div>
    </div>
  );

  const buttons = (cls: string) => (
    <div className={cls}>
      <a className="btn go" href={primaryHref} target="_blank" rel="noopener noreferrer">
        {primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
      </a>
      <a className="btn watch" href={secondaryHref}>
        <i>
          <svg viewBox="0 0 8 8" aria-hidden="true">
            <path d="M1 .6v6.8L7 4z" fill="currentColor" />
          </svg>
        </i>
        {secondaryCta}
      </a>
    </div>
  );

  return (
    <div ref={rootRef} className={cn("oh", wide && "oh-wide", className)}>
      {wide ? (
        <div className="oh-stage">
          <h1 className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>
          <p className="abs sub">{lines(subtitle)}</p>
          {buttons("abs btns")}
          <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden="true">
            <path className="base" style={{ "--len": "240" } as React.CSSProperties} d="M219 452C219 520 262 598 420 612" />
            <path className="base" style={{ "--len": "230" } as React.CSSProperties} d="M1222 552C1214 604 1176 646 1016 662" />
            <path className="pulse" d="M219 452C219 520 262 598 420 612" />
            <path className="pulse r" d="M1222 552C1214 604 1176 646 1016 662" />
          </svg>
          {scene}
          <div className="card cardL">
            <div className="float">
              <span className="wave" aria-hidden="true">
                <b /><b /><b /><b /><b />
              </span>
              <h4>{lines(cardLeft.title)}</h4>
              <p>{lines(cardLeft.text)}</p>
            </div>
          </div>
          <div className="card cardR">
            <div className="float">
              <span className="stack" aria-hidden="true">
                {avatars.map((src) => (
                  <i key={src} style={{ backgroundImage: `url(${src})` }} />
                ))}
                <i className="plus">+</i>
              </span>
              <h4>{lines(cardRight.title)}</h4>
              <p>{lines(cardRight.text)}</p>
            </div>
          </div>
          <a className="abs badge" href={badgeHref} target="_blank" rel="noopener noreferrer" aria-label={primaryCta}>
            <svg className="oh-ring" viewBox="0 0 96 96" aria-hidden="true">
              <defs>
                <path id={circleId} d="M48 48m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" />
              </defs>
              <text>
                <textPath href={`#${circleId}`} startOffset="0" textLength="236" lengthAdjust="spacing">
                  {badgeText}
                </textPath>
              </text>
            </svg>
            <Sparkle className="star" />
          </a>
          <span className="abs tl-line corner" />
          <p className="abs trusted corner">{trust}</p>
          <div className="abs stars corner" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Sparkle key={i} />
            ))}
          </div>
          <Sparkle className="abs br-star" />
          <span className="abs br-line corner" />
          <p className="abs calm corner">{corner}</p>
        </div>
      ) : (
        <div className="ohm">
          <h1 className="h1m">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>
          <p className="subm">{subtitle}</p>
          {buttons("btnsm")}
          <div className="scene-box">
            <div className="scene-stage">{scene}</div>
          </div>
          <div className="cards-m">
            <div className="card-m">
              <span
                className="wave"
                aria-hidden="true"
                style={{
                  position: "relative",
                  left: 0,
                  top: 0,
                  display: "inline-flex",
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: "var(--muted)",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2.4,
                }}
              >
                <b /><b /><b /><b /><b />
              </span>
              <h4>{cardLeft.title}</h4>
              <p>{cardLeft.text}</p>
            </div>
            <div className="card-m">
              <span className="stack" aria-hidden="true" style={{ display: "flex" }}>
                {avatars.map((src) => (
                  <i
                    key={src}
                    style={{
                      backgroundImage: `url(${src})`,
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      backgroundSize: "cover",
                      marginRight: -8,
                      boxShadow: "0 0 0 2px var(--card)",
                      display: "block",
                    }}
                  />
                ))}
              </span>
              <h4>{cardRight.title}</h4>
              <p>{cardRight.text}</p>
            </div>
          </div>
          <p className="trust-m">{trust.replace("\n", " ")}</p>
        </div>
      )}
    </div>
  );
}
