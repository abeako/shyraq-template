import { cva } from "class-variance-authority";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { cn, waLink } from "../../lib/utils";
import { Section, SectionHeader } from "../ui/section";
import { Glow } from "../ui/glow";
import { Reveal } from "../ui/reveal";
import { ArrowRight } from "../icons";

const cardVariants = cva(
  "group relative flex min-h-[196px] w-full flex-col justify-between gap-6 overflow-hidden rounded-2xl p-6 glow-panel transition-transform duration-300 ease-out hover:scale-[1.02] md:min-h-[250px] md:p-8",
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
  external = false,
}: {
  className?: string;
  tone: "a" | "b" | "c" | "d";
  title: string;
  description?: string;
  href: string;
  linkLabel: string;
  image?: string;
  external?: boolean;
}) {
  return (
    <div className={cn(cardVariants({ tone }), className)}>
      <div className="relative z-10 flex max-w-[16rem] flex-col gap-2.5 md:max-w-[25rem]">
        <h3 className="font-display text-[25px] leading-[1.08] font-semibold tracking-tight md:text-[34px]">{title}</h3>
        {description ? <p className="text-sm leading-relaxed opacity-80 md:text-[15px]">{description}</p> : null}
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
        <Reveal>
          <SectionHeader title={directions.title} subtitle={directions.subtitle} />
        </Reveal>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-6">
          {directions.items.map((d, i) => (
            <Reveal key={d.id} delay={i * 110}>
              <ServiceCard
                tone={d.tone}
                title={t(d.title)}
                description={d.description ? t(d.description) : undefined}
                href={waLink(center.whatsapp, d.message)}
                linkLabel={t(d.linkLabel)}
                image={d.image}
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
