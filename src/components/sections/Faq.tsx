import { useId, useState } from "react";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { cn, waLink } from "../../lib/utils";
import { Section, SectionHeader } from "../ui/section";
import { Glow } from "../ui/glow";
import { ButtonLink } from "../ui/button";
import { MessageCircle, Plus } from "../icons";

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const qId = `${id}-q${i}`;
        const aId = `${id}-a${i}`;
        return (
          <div key={i} className={cn("rounded-2xl border border-border bg-card transition-shadow duration-300", isOpen && "glow-panel")}>
            <h3>
              <button
                id={qId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={aId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-semibold md:px-6 md:text-lg"
              >
                {item.q}
                <Plus aria-hidden="true" className={cn("size-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45")} />
              </button>
            </h3>
            <div
              id={aId}
              role="region"
              aria-labelledby={qId}
              className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground md:px-6">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Faq() {
  const t = useT();
  const { faq, center } = site;
  return (
    <Section id="faq" name="Вопросы и цены" source="FAQ" className="isolate overflow-x-clip bg-background px-5 py-16 md:px-20 md:py-28">
      <Glow className="top-[20%] right-[-12%]" strength={0.15} />
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <SectionHeader title={faq.title} align="left" className="md:sticky md:top-28 md:self-start">
          <ButtonLink href={waLink(center.whatsapp, faq.askMessage)} external variant="outline" className="mt-2 py-3 whitespace-normal">
            <MessageCircle aria-hidden="true" />
            {t(faq.askLabel)}
          </ButtonLink>
        </SectionHeader>
        <Accordion items={faq.items.map((i) => ({ q: t(i.q), a: t(i.a) }))} />
      </div>
    </Section>
  );
}
