import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { Section, SectionHeader } from "../ui/section";
import { Glow } from "../ui/glow";
import { PhotoPlaceholder } from "../ui/photo";
import { Instagram } from "../icons";
import { Reveal } from "../ui/reveal";

function TeacherCard({ name, role, detail, instagram, photo }: { name: string; role: string; detail?: string; instagram?: string; photo?: string }) {
  return (
    <article className="group flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-1.5">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl glow-panel">
        <div className="size-full transition-transform duration-500 group-hover:scale-105">
          {photo ? (
            <img src={photo} alt={name} loading="lazy" decoding="async" className="size-full object-cover object-top" />
          ) : (
            <PhotoPlaceholder label="Фото преподавателя" />
          )}
        </div>
        {detail ? (
          <span className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold backdrop-blur">{detail}</span>
        ) : null}
        {instagram ? (
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram: ${name}`}
            className="absolute right-3 bottom-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-background/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
          >
            <Instagram className="size-4" aria-hidden="true" />
          </a>
        ) : null}
      </div>
      <div>
        <h3 className="text-base leading-tight font-bold md:text-lg">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </article>
  );
}

export function Teachers() {
  const t = useT();
  const { teachers } = site;
  if (!teachers.items.length) return null;
  return (
    <Section
      id="teachers"
      name="Преподаватели"
      source="Creative Team Showcase"
      note="Скрыта без данных"
      className="isolate overflow-x-clip bg-card px-5 py-16 md:px-20 md:py-28"
    >
      <Glow className="top-[25%] right-[-10%]" strength={0.17} />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 md:gap-14">
        <Reveal from="zoom">
          <SectionHeader title={teachers.title} subtitle={teachers.subtitle} />
        </Reveal>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-6">
          {teachers.items.map((p, i) => (
            <Reveal key={i} from={i % 2 ? "tiltR" : "tilt"} delay={(i % 4) * 130} duration={1000}>
            <TeacherCard
              name={p.name}
              role={t(p.role)}
              detail={p.detail ? t(p.detail) : undefined}
              instagram={p.instagram}
              photo={p.photo}
            />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
