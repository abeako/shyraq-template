import { useEffect, useRef } from "react";
import { site } from "../../site.config";
import { useReducedMotion } from "../../lib/hooks";
import { clamp } from "../../lib/utils";
import { Section, SectionHeader } from "../ui/section";
import { Photo } from "../ui/photo";
import { Reveal } from "../ui/reveal";
import { ArrowLeft, ArrowRight, Calendar, MessageSquare, Star } from "../icons";

/*
 * Smear Carousel: бесконечная лента фото, едет сама; карточки по краям
 * чуть поворачиваются и уменьшаются. Наведение/касание — пауза,
 * мышью можно тянуть. Лента работает только пока секция на экране.
 */

const SPEED = 28; // px/сек
const RESUME_DELAY = 2500; // мс после взаимодействия

function SmearCarousel({ photos }: { photos: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();
  const count = photos.length;
  const items = [...photos, ...photos, ...photos];
  const pausedUntil = useRef(0);
  const holding = useRef(false);
  const pos = useRef(0);

  const resumeLater = (ms = RESUME_DELAY) => {
    pausedUntil.current = performance.now() + ms;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // геометрия кэшируется и обновляется только при ресайзе — без чтения layout в каждом кадре
    let centers: number[] = [];
    let half = 1;
    let loop = 0;
    let first = 0;
    const measure = () => {
      const els = itemRefs.current;
      const base = track.offsetLeft;
      centers = els.map((el) => (el ? el.offsetLeft - base + el.offsetWidth / 2 : 0));
      half = track.clientWidth / 2;
      first = els[0] ? els[0].offsetLeft - base : 0;
      loop = els[0] && els[count] ? els[count]!.offsetLeft - els[0]!.offsetLeft : 0;
    };
    measure();
    const mid = itemRefs.current[count];
    if (mid) track.scrollLeft = mid.offsetLeft - track.offsetLeft - (track.clientWidth - mid.offsetWidth) / 2;
    pos.current = track.scrollLeft;

    const last: string[] = [];
    const paint = () => {
      if (reduced) return;
      const sl = track.scrollLeft;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = clamp((centers[i] - sl - half) / half, -1.4, 1.4);
        const k = clamp(Math.abs(d) - 0.25, 0, 1.2);
        const key = k.toFixed(2) + (d < 0 ? "-" : "+");
        if (last[i] === key) return;
        last[i] = key;
        // лёгкий наклон по краям; без blur — размытие в каждом кадре и тормозило ленту
        el.style.transform = `perspective(1200px) rotateY(${(-Math.sign(d) * k * 10).toFixed(2)}deg) scale(${(1 - k * 0.08).toFixed(4)})`;
        el.style.opacity = (1 - k * 0.25).toFixed(3);
      });
    };
    const wrap = () => {
      if (!loop) return;
      if (track.scrollLeft > first + 2 * loop - half) {
        track.scrollLeft -= loop;
        pos.current -= loop;
      } else if (track.scrollLeft < first + loop - half) {
        track.scrollLeft += loop;
        pos.current += loop;
      }
    };

    let raf = 0;
    let prev = 0;
    let visible = false;
    const tick = (now: number) => {
      const dt = prev ? Math.min(64, now - prev) / 1000 : 0;
      prev = now;
      if (!reduced && !holding.current && now > pausedUntil.current) {
        pos.current += SPEED * dt;
        track.scrollLeft = pos.current;
        wrap();
      } else {
        pos.current = track.scrollLeft;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible && !document.hidden) {
        prev = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    paint();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(track);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => {
      measure();
      last.length = 0;
      paint();
    });
    ro.observe(track);
    const onScroll = () => {
      if (holding.current || performance.now() < pausedUntil.current) wrap();
      if (!raf) paint();
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      track.removeEventListener("scroll", onScroll);
    };
  }, [reduced, count]);

  const drag = useRef<{ x: number; left: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    holding.current = true;
    if (e.pointerType === "mouse" && trackRef.current) {
      drag.current = { x: e.clientX, left: trackRef.current.scrollLeft };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current && trackRef.current) trackRef.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const release = () => {
    holding.current = false;
    drag.current = null;
    resumeLater();
  };
  const go = (dir: number) => {
    const track = trackRef.current;
    const first = itemRefs.current[0];
    if (!track || !first) return;
    resumeLater(RESUME_DELAY + 600);
    track.scrollBy({ left: dir * (first.offsetWidth + 16), behavior: reduced ? "auto" : "smooth" });
  };

  const navBtn =
    "flex size-12 items-center justify-center rounded-full border border-border bg-card glow-panel transition-colors hover:bg-muted";
  return (
    <div>
      <div
        ref={trackRef}
        className="flex cursor-grab gap-4 overflow-x-auto px-[22vw] pb-4 select-none [scrollbar-width:none] active:cursor-grabbing md:gap-6 md:px-[30vw] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label="Фото центра, лента едет сама; наведите или коснитесь, чтобы остановить"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") holding.current = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") release();
        }}
        onTouchStart={() => (holding.current = true)}
        onTouchEnd={release}
        onWheel={() => resumeLater()}
        onFocus={() => (holding.current = true)}
        onBlur={release}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {items.map((src, i) => (
          <div
            key={i}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            aria-hidden={i < count || i >= 2 * count ? true : undefined}
            className="pointer-events-none aspect-[3/4] w-[56vw] shrink-0 overflow-hidden rounded-2xl will-change-transform md:w-[28vw] lg:w-[22vw]"
          >
            <Photo src={src} />
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Предыдущее фото" className={navBtn}>
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Следующее фото" className={navBtn}>
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function Gallery() {
  const { gallery, center, ui } = site;
  const chips = [
    { icon: Star, text: `${center.rating} ${ui.trustRating}` },
    { icon: MessageSquare, text: `${center.reviewsCount} ${ui.trustReviews}` },
    { icon: Calendar, text: ui.trustSince.replace("{year}", center.since) },
  ];
  return (
    <Section id="gallery" name="Фото и цифры доверия" source="Smear Carousel" className="overflow-hidden bg-muted py-16 md:py-28">
      <div className="mx-auto mb-10 max-w-[1280px] px-5 md:mb-14 md:px-20">
        <Reveal from="zoom">
        <SectionHeader title={gallery.title} subtitle={gallery.subtitle}>
          <ul className="mt-2 flex flex-wrap justify-center gap-2">
            {chips.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold shadow-sm"
              >
                <Icon className="size-4" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </SectionHeader>
        </Reveal>
      </div>
      <Reveal from="right" delay={150} duration={1100}>
        <SmearCarousel photos={gallery.photos} />
      </Reveal>
    </Section>
  );
}
