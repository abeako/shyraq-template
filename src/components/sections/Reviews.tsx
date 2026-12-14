import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { cn } from "../../lib/utils";
import { Section, SectionHeader } from "../ui/section";
import { Glow } from "../ui/glow";
import { ButtonLink } from "../ui/button";
import { ArrowUpRight, Star } from "../icons";

type Review = (typeof site.reviews.items)[number];

function ReviewCard({ item }: { item: Review }) {
  return (
    <figure className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex gap-0.5" aria-label={`Оценка ${item.rating} из 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden="true" className={cn("size-4", i < item.rating ? "fill-current" : "opacity-25")} />
        ))}
      </div>
      <blockquote className="text-[15px] leading-relaxed">{item.text}</blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="size-9 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        <span className="flex flex-col">
          <span className="text-sm font-semibold">{item.author}</span>
          <span className="text-xs text-muted-foreground">
            {site.reviews.source}
            {item.date ? ` · ${item.date}` : ""}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Колонка отзывов, бесконечно едущая вверх (пауза при наведении). */
function Column({ items, duration, className }: { items: Review[]; duration: number; className?: string }) {
  return (
    <div className={cn("group overflow-hidden", className)}>
      <div
        className="flex animate-marquee-y flex-col gap-5 pb-5 group-hover:[animation-play-state:paused]"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {[...items, ...items].map((item, i) => (
          <div key={i} aria-hidden={i >= items.length ? true : undefined}>
            <ReviewCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Reviews() {
  const t = useT();
  const { reviews, center } = site;
  const cols = [0, 1, 2].map((c) => reviews.items.filter((_, i) => i % 3 === c));
  return (
    <Section id="reviews" name="Отзывы" source="Infinite Testimonials Scroller" className="isolate overflow-x-clip bg-muted px-5 py-16 md:px-20 md:py-28">
      <Glow className="top-[35%] left-[-15%]" strength={0.17} />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 md:gap-14">
        <SectionHeader title={reviews.title} subtitle={reviews.subtitle}>
          <ButtonLink href={center.twoGisUrl} external variant="outline" className="mt-2">
            {t(reviews.allReviewsLabel)}
            <ArrowUpRight aria-hidden="true" />
          </ButtonLink>
        </SectionHeader>
        <div className="grid max-h-[680px] grid-cols-1 gap-5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] md:grid-cols-2 lg:grid-cols-3">
          <Column items={cols[0].length ? cols[0] : reviews.items} duration={38} />
          <Column items={cols[1].length ? cols[1] : reviews.items} duration={48} className="hidden md:block" />
          <Column items={cols[2].length ? cols[2] : reviews.items} duration={42} className="hidden lg:block" />
        </div>
      </div>
    </Section>
  );
}
