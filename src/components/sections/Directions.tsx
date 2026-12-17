import { cva } from "class-variance-authority";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { cn, waLink } from "../../lib/utils";
import { Section, SectionHeader } from "../ui/section";
import { Glow } from "../ui/glow";
import { Reveal } from "../ui/reveal";
import { ArrowRight, BookOpen, GraduationCap, Languages, Sparkles, Trophy } from "../icons";

const ICONS: Record<string, typeof BookOpen> = { ubt: BookOpen, ielts: Languages, nis: Trophy, trial: Sparkles };

const cardVariants = cva(
  "group relative flex min-h-[196px] w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl p-6 glow-panel transition-transform duration-300 ease-out hover:scale-[1.02] md:min-h-[250px] md:p-8",
  {
    variants: {
      tone: {
        a: "bg-inverse text-inverse-foreground",
        b: "bg-accent text-accent-foreground",
        c: "bg-card text-card-foreground ring-1 ring-border",
        d: "bg-secondary text-secondary-foreground",
      },
    },
    defaultVariants: { tone: "c" },
  },
);

function ServiceCard({
  className,
  tone,
  title,
  description,
  href,
  linkLabel,
  image,
  icon,
  tags,
  external = false,
}: {
  className?: string;
  tone: "a" | "b" | "c" | "d";
  title: string;
  description?: string;
  href: string;
  linkLabel: string;
  image?: string;
  icon?: string;
  tags?: string[];
  external?: boolean;
}) {
  const Icon = ICONS[icon ?? ""] ?? GraduationCap;
  const dark = tone === "a";
  return (
    <div className={cn(cardVariants({ tone }), className)}>
      {/* большая полупрозрачная иконка в углу — чтобы карточка не казалась пустой */}
      <Icon
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute -right-6 -bottom-8 size-40 rotate-[-12deg] opacity-[0.07] transition-transform duration-700 ease-out group-hover:rotate-0 group-hover:scale-105 md:size-56"
      />
      <span
        aria-hidden="true"
        className={cn(
          "dir-icon relative z-10 flex size-14 items-center justify-center rounded-2xl shadow-[0_12px_24px_-14px_rgb(0_0_0/0.5)] md:size-16",
          dark ? "bg-[var(--lime,#c8f26a)] text-[var(--on-lime,#1e1c47)]" : "bg-[var(--indigo,#2a2766)] text-white",
        )}
      >
        <Icon className="size-7 md:size-8" strokeWidth={1.75} />
      </span>
      <div className="relative z-10 flex max-w-[16rem] flex-col gap-2.5 md:max-w-[25rem]">
        <h3 className="font-display text-[25px] leading-[1.08] font-semibold tracking-tight md:text-[34px]">{title}</h3>
        {description ? <p className="text-sm leading-relaxed opacity-80 md:text-[15px]">{description}</p> : null}
        {tags?.length ? (
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  dark ? "bg-white/12 text-white" : "bg-[var(--indigo,#2a2766)]/8 text-current",
                )}
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="relative z-10 flex items-center gap-2 text-sm font-bold underline-offset-4 group-hover:underline after:absolute after:inset-[-999px] after:content-[''] md:text-[15px]"
      >
        {linkLabel}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </a>
      {image ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          className="pointer-events-none absolute -right-6 -bottom-6 size-36 object-contain transition-transform duration-500 ease-in-out group-hover:translate-x-2.5 group-hover:rotate-3 group-hover:scale-110 md:-right-8 md:-bottom-8 md:size-52"
        />
      ) : null}
    </div>
  );
}

export function Directions() {
  const t = useT();
  const { directions, center } = site;
  return (
    <Section id="directions" name="Направления" source="Service Card" className="isolate overflow-x-clip bg-card px-5 py-16 md:px-20 md:py-28">
      <Glow className="top-[30%] left-1/2 -translate-x-1/2" strength={0.17} />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:gap-14">
        <Reveal from="zoom">
          <SectionHeader title={directions.title} subtitle={directions.subtitle} />
        </Reveal>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-6">
          {directions.items.map((d, i) => (
            <Reveal key={d.id} delay={(i % 2) * 140 + 60} from={i % 2 ? "right" : "left"} duration={900} className="dir-card">
              <ServiceCard
                tone={d.tone}
                title={t(d.title)}
                description={d.description ? t(d.description) : undefined}
                href={waLink(center.whatsapp, d.message)}
                linkLabel={t(d.linkLabel)}
                image={d.image}
                icon={d.icon ?? d.id}
                tags={d.tags?.map((x) => t(x))}
                external
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
