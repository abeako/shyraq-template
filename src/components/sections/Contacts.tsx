import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { waLink } from "../../lib/utils";
import { Section, SectionHeader } from "../ui/section";
import { ButtonLink } from "../ui/button";
import { PhotoPlaceholder } from "../ui/photo";
import { Clock, Instagram, MapPin, MessageCircle, Navigation, Phone } from "../icons";

export function Contacts() {
  const t = useT();
  const { contacts, center, whatsappDefaultMessage, ui } = site;
  const rows = [
    { icon: MapPin, label: ui.contactAddress, value: `${center.city}, ${center.address}` },
    { icon: Clock, label: ui.contactHours, value: center.hours },
    { icon: Phone, label: ui.contactPhone, value: center.phoneDisplay },
    { icon: Instagram, label: "Instagram", value: center.instagramHandle },
  ];
  return (
    <Section id="contacts" name="Адрес и контакты" className="bg-card px-5 py-16 md:px-20 md:py-28">
      <div className="mx-auto grid max-w-[1280px] gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl md:order-none md:aspect-auto md:min-h-[460px]">
          {contacts.mapImage ? (
            <img src={contacts.mapImage} alt={contacts.mapLabel} loading="lazy" className="size-full object-cover" />
          ) : (
            <PhotoPlaceholder label={contacts.mapLabel} />
          )}
        </div>
        <div className="flex flex-col gap-8 md:py-4">
          <SectionHeader title={contacts.title} align="left" />
          <dl className="flex flex-col gap-5">
            {rows.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap gap-3">
            <ButtonLink href={center.twoGisUrl} external>
              <Navigation aria-hidden="true" />
              {t(contacts.routeLabel)}
            </ButtonLink>
            <ButtonLink href={waLink(center.whatsapp, whatsappDefaultMessage)} external variant="outline">
              <MessageCircle aria-hidden="true" />
              {t(contacts.writeLabel)}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
