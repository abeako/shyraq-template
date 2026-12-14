import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { waLink } from "../../lib/utils";
import { Section } from "../ui/section";
import { OrbitHero } from "../orbit-hero/OrbitHero";

export function Hero() {
  const t = useT();
  const { hero, center, whatsappDefaultMessage } = site;
  const wa = waLink(center.whatsapp, whatsappDefaultMessage);
  return (
    <Section id="hero" name="Первый экран" source="Orbit Hero">
      <OrbitHero
        titleLine1={t(hero.titleLine1)}
        titleLine2={t(hero.titleLine2)}
        subtitle={t(hero.subtitle)}
        primaryCta={t(hero.cta)}
        primaryHref={wa}
        secondaryCta={t(hero.secondaryCta)}
        secondaryHref={hero.secondaryHref}
        portrait={hero.portrait}
        badgeText={hero.badgeText}
        badgeHref={wa}
        cardLeft={hero.cardLeft}
        cardRight={hero.cardRight}
        avatars={hero.avatars}
        trust={hero.trust}
        corner={hero.corner}
        ring={hero.ring}
        tiles={hero.ringTiles}
        ringSeconds={hero.ringSeconds}
      />
    </Section>
  );
}
