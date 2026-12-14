import type { ReactNode } from "react";
import { site, type SectionId } from "../../site.config";
import { cn } from "../../lib/utils";
import { useT, type Text } from "../../lib/i18n";

/** Обёртка секции; при debug.sectionLabels показывает служебную плашку. */
export function Section({
  id,
  name,
  source,
  note,
  className,
  children,
}: {
  id: SectionId | "finale";
  name: string;
  source?: string;
  note?: string;
  className?: string;
  children: ReactNode;
}) {
  const idx = site.sections.indexOf(id as SectionId);
  const num = idx >= 0 ? String(idx + 1).padStart(2, "0") : "··";
  return (
    <section id={id} className={cn("relative", className)}>
      {site.debug.sectionLabels ? (
        <div className="pointer-events-none absolute left-3 top-3 z-50 flex max-w-[calc(100%-1.5rem)] flex-wrap items-center gap-1.5 md:left-5 md:top-5">
          <span className="rounded-md border border-dashed border-foreground/40 bg-background/90 px-2 py-1 font-mono text-[11px] leading-none text-foreground backdrop-blur">
            {num} · {name}
            {source ? <span className="text-muted-foreground"> · 21st: {source}</span> : null}
          </span>
          {note ? (
            <span className="rounded-md bg-foreground px-2 py-1 font-mono text-[11px] leading-none text-background">{note}</span>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
  children,
}: {
  title: Text;
  subtitle?: Text;
  align?: "center" | "left";
  className?: string;
  children?: ReactNode;
}) {
  const t = useT();
  return (
    <header
      className={cn(
        "flex flex-col gap-3.5",
        align === "center" ? "mx-auto max-w-2xl items-center text-center" : "max-w-xl items-start",
        className,
      )}
    >
      <h2 className="font-display text-[34px] leading-[1.08] font-semibold tracking-tight text-balance md:text-[52px] md:leading-[1.05]">
        {t(title)}
      </h2>
      {subtitle ? (
        <p className="max-w-xl text-[15px] leading-relaxed text-pretty text-muted-foreground md:text-base">{t(subtitle)}</p>
      ) : null}
      {children}
    </header>
  );
}
