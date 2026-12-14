import { useEffect, useState } from "react";
import { site } from "../../site.config";
import { useLocale, useT, type Locale } from "../../lib/i18n";
import { cn, waLink } from "../../lib/utils";
import { ButtonLink } from "../ui/button";
import { Menu, MessageCircle, X } from "../icons";

function LocaleSwitch({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  const items: { id: Locale; label: string }[] = [
    { id: "kz", label: "ҚАЗ" },
    { id: "ru", label: "РУС" },
  ];
  return (
    <div role="group" aria-label="Язык сайта" className={cn("flex rounded-full bg-muted p-1", className)}>
      {items.map((i) => (
        <button
          key={i.id}
          type="button"
          aria-pressed={locale === i.id}
          onClick={() => setLocale(i.id)}
          className={cn(
            "min-h-9 rounded-full px-3 text-xs font-bold transition-colors",
            locale === i.id ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {i.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Шапка прячется, когда листают вниз, и плавно возвращается, когда листают вверх.
 * Возле самого верха страницы шапка видна всегда.
 */
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const dy = y - lastY;
      if (y < 120) setHidden(false);
      else if (dy > 8) setHidden(true);
      else if (dy < -8) setHidden(false);
      else return; // мелкое дрожание не считаем, ждём явного движения
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return hidden;
}

export function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const hidden = useHideOnScroll() && !open;
  const { center, nav, whatsappDefaultMessage } = site;
  const wa = waLink(center.whatsapp, whatsappDefaultMessage);
  return (
    <header
      className={cn(
        "sticky top-0 z-[60] border-b border-border/60 bg-background/85 backdrop-blur-md transition-[translate,opacity] will-change-transform motion-reduce:transition-none",
        hidden
          ? "-translate-y-full opacity-0 duration-300 ease-[cubic-bezier(.4,0,1,1)]"
          : "translate-y-0 opacity-100 duration-700 ease-[cubic-bezier(.22,1,.36,1)]",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:h-20 md:px-10">
        <a href="#hero" className="flex items-center gap-2 font-bold" aria-label={center.fullName}>
          <span className="flex h-10 items-center rounded-xl bg-primary px-3 text-sm text-primary-foreground">{center.name}</span>
          <span className="hidden text-sm leading-tight sm:block">{center.city}</span>
        </a>
        <nav aria-label="Разделы" className="hidden rounded-full border border-border bg-card p-1 lg:flex">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {t(l.label)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LocaleSwitch className="hidden sm:flex" />
          <ButtonLink href={wa} external size="sm" className="hidden md:inline-flex">
            <MessageCircle aria-hidden="true" />
            WhatsApp
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-menu" className="border-t border-border bg-background px-4 pt-2 pb-6 lg:hidden">
          <nav aria-label="Разделы" className="flex flex-col">
            {nav.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-border/60 py-4 text-lg font-semibold">
                {t(l.label)}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex items-center justify-between gap-3">
            <LocaleSwitch />
            <ButtonLink href={wa} external>
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
