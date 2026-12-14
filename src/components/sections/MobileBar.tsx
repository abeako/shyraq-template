import { useEffect, useState } from "react";
import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { cn, waLink } from "../../lib/utils";
import { ButtonLink } from "../ui/button";
import { MessageCircle } from "../icons";

/** Кнопка WhatsApp, прилипающая к низу экрана на телефоне после первого экрана. */
export function MobileBar() {
  const t = useT();
  const [shown, setShown] = useState(false);
  const { center, mobileBar, whatsappDefaultMessage } = site;
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setShown(window.scrollY > window.innerHeight * 0.8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-[70] border-t border-border bg-background/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 md:hidden",
        shown ? "translate-y-0" : "translate-y-full",
      )}
    >
      <ButtonLink href={waLink(center.whatsapp, whatsappDefaultMessage)} external className="w-full" tabIndex={shown ? 0 : -1}>
        <MessageCircle aria-hidden="true" />
        {t(mobileBar.label)}
      </ButtonLink>
    </div>
  );
}
