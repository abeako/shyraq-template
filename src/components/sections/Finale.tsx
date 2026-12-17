import { site } from "../../site.config";
import { useT } from "../../lib/i18n";
import { waLink } from "../../lib/utils";
import { Section } from "../ui/section";
import { ArrowRight } from "../icons";

/*
 * Финал и подвал. Если в конфиге есть finale.image — картина с плавным переходом
 * в цвет подвала; если нет — нарисованная ночная сцена (SVG).
 * Цвета сцены берутся из темы: --sq-finale-top / --sq-finale-bottom.
 */
/** ссылка подвала: на телефоне — «пилюля» в ряду, на компьютере — обычная строка списка */
const ROW_LINK =
  "inline-flex min-h-10 items-center rounded-full bg-white/8 px-4 hover:underline lg:min-h-0 lg:rounded-none lg:bg-transparent lg:px-0 lg:py-1";
const TOP = "var(--sq-finale-top, #142c4d)";
const BOTTOM = "var(--sq-finale-bottom, #0e1722)";

function Hill({ className, fit }: { className?: string; fit: "meet" | "slice" }) {
  return (
    <svg className={className} viewBox="0 0 1440 560" preserveAspectRatio={`xMidYMax ${fit}`}>
      <defs>
        <radialGradient id={`glow-${fit}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd88a" stopOpacity=".95" />
          <stop offset=".35" stopColor="#ffb54d" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffb54d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`hill-${fit}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f5a3a" />
          <stop offset="1" stopColor="#1a2619" />
        </linearGradient>
      </defs>
      <path d="M0 200 C 220 150 420 170 620 200 C 780 222 900 250 1000 300 L 1060 380 L 1040 470 L 1000 560 L 0 560 Z" fill={`url(#hill-${fit})`} />
      <path d="M1000 300 L 1060 380 L 1040 470 L 1000 560 L 960 560 L 990 460 L 1010 380 Z" fill="#2a2f3a" opacity=".9" />
      <path d="M170 560 C 240 470 300 400 380 330 C 430 290 470 262 520 240" fill="none" stroke="#9c7d55" strokeWidth="26" strokeLinecap="round" opacity=".55" />
      <g transform="translate(70 70)">
        <rect x="0" y="40" width="150" height="110" fill="#5b3f2a" />
        <path d="M-12 46 L 75 0 L 162 46 Z" fill="#7a4a30" />
        <rect x="88" y="78" width="38" height="72" fill="#3d2a1c" />
        <rect x="22" y="72" width="30" height="24" fill="#2a1d14" />
      </g>
      <g stroke="#3b2c22" strokeWidth="6" strokeLinecap="round">
        <line x1="300" y1="40" x2="306" y2="210" />
        <line x1="280" y1="56" x2="324" y2="50" />
        <line x1="306" y1="210" x2="330" y2="176" />
      </g>
      <path d="M0 70 C 120 90 220 70 302 52" fill="none" stroke="#1d2233" strokeWidth="2" />
      <circle cx="560" cy="262" r="110" fill={`url(#glow-${fit})`} />
      <g transform="translate(520 205)">
        <ellipse cx="38" cy="78" rx="46" ry="10" fill="#141c14" opacity=".5" />
        <path d="M14 76 C 10 46 22 30 38 30 C 54 30 64 46 60 76 Z" fill="#c9c2b6" />
        <circle cx="38" cy="18" r="14" fill="#3a2a22" />
        <path d="M54 52 L 86 60 L 80 78 L 50 72 Z" fill="#e9e6df" />
        <path d="M56 50 L 82 42 L 86 60 L 56 56 Z" fill="#fff4cf" />
      </g>
    </svg>
  );
}

function NightScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b1430_0%,#14224a_45%,#2b3d6e_75%,#4a5b88_100%)]" />
      <div className="absolute inset-x-0 top-0 h-1/2 opacity-80 [background-image:radial-gradient(1.2px_1.2px_at_12%_18%,#fff_99%,transparent),radial-gradient(1px_1px_at_28%_8%,#fff_99%,transparent),radial-gradient(1.4px_1.4px_at_46%_26%,#fff_99%,transparent),radial-gradient(1px_1px_at_63%_12%,#fff_99%,transparent),radial-gradient(1.3px_1.3px_at_78%_30%,#fff_99%,transparent),radial-gradient(1px_1px_at_88%_6%,#fff_99%,transparent),radial-gradient(1px_1px_at_6%_40%,#fff_99%,transparent),radial-gradient(1.2px_1.2px_at_37%_44%,#fff_99%,transparent),radial-gradient(1px_1px_at_70%_48%,#fff_99%,transparent)]" />
      <div className="absolute right-[-10%] bottom-[calc(var(--ground)-20px)] h-[220px] w-[90%] blur-[2px] md:h-[38%] md:w-[75%] [background-image:radial-gradient(ellipse_30%_40%_at_30%_60%,#e6ecf7_0%,#b9c5e0_45%,transparent_70%),radial-gradient(ellipse_28%_36%_at_62%_48%,#dfe6f4_0%,#aebbd9_45%,transparent_70%),radial-gradient(ellipse_34%_42%_at_88%_64%,#d6deef_0%,#a3b1d2_45%,transparent_70%),radial-gradient(ellipse_40%_30%_at_55%_86%,#c8d2ea_0%,#8f9fc6_50%,transparent_75%)]" />
      <Hill fit="meet" className="absolute inset-x-0 bottom-[calc(var(--ground)-1px)] h-[180px] w-full md:hidden" />
      <Hill fit="slice" className="absolute inset-x-0 bottom-[calc(var(--ground)-1px)] hidden aspect-[1440/560] h-auto w-full md:block" />
      <div className="absolute inset-x-0 bottom-0 h-[var(--ground)] bg-[linear-gradient(180deg,#1a2619_0%,#0c120c_60%)]" />
    </div>
  );
}

export function Finale() {
  const t = useT();
  const { finale, center, nav, whatsappDefaultMessage, ui } = site;
  const year = new Date().getFullYear();
  const wa = waLink(center.whatsapp, whatsappDefaultMessage);

  const cta = (
    <div className="mx-auto grid w-full max-w-[1360px] gap-7 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:items-end md:gap-12 [text-shadow:0_2px_24px_rgb(0_0_0/0.35)]">
      <div>
        <p className="text-base opacity-85 md:text-xl">{t(finale.kicker)}</p>
        <p className="mt-2 font-display text-[60px] leading-[0.95] font-normal tracking-tight italic md:text-[88px] xl:text-[132px]">
          {t(finale.bigWord)}
        </p>
      </div>
      <div className="flex flex-col items-start gap-5 md:pb-5">
        <p className="max-w-sm text-base leading-relaxed opacity-90 md:text-lg">{t(finale.text)}</p>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f4efe6] px-6 text-[15px] font-semibold text-[#14182a] shadow-[0_0_32px_-10px_rgb(var(--glow)/0.5),0_10px_26px_-14px_rgb(var(--glow)/0.7)] transition-transform [text-shadow:none] hover:-translate-y-0.5"
        >
          {t(finale.cta)}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <Section
      id="finale"
      name="Финал и подвал"
      source="Cloud Ledge Hero"
      note={finale.image ? undefined : "картину вставим позже"}
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[2.5rem] text-[#f4efe6] md:-mt-14 md:rounded-t-[3.5rem]"
    >
      <footer className="relative" style={{ background: BOTTOM }}>
        {finale.image ? (
          <div className="relative" style={{ background: TOP }}>
            <div className="relative z-10 px-5 pt-16 pb-6 md:absolute md:inset-x-0 md:top-0 md:px-12 md:pt-[6.5vw]">{cta}</div>
            <div className="relative">
              <img
                src={finale.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="block h-[440px] w-full object-cover object-[38%_70%] sm:h-[540px] md:aspect-video md:h-auto"
              />
              <div className="absolute inset-x-0 top-0 h-24 md:hidden" style={{ background: `linear-gradient(${TOP}, transparent)` }} />
              <div
                className="absolute inset-x-0 bottom-0 h-[42%]"
                style={{
                  background: `linear-gradient(to bottom, transparent 0%, color-mix(in srgb, ${BOTTOM} 70%, transparent) 55%, ${BOTTOM} 92%)`,
                }}
              />
            </div>
          </div>
        ) : (
          <div className="relative min-h-[720px] [--ground:0px]">
            <NightScene />
            <div className="relative z-10 px-5 pt-16 md:px-12 md:pt-24">{cta}</div>
          </div>
        )}
        <div className="relative z-10 -mt-20 px-5 pb-28 md:-mt-36 md:px-12 md:pb-10">
          <div className="mx-auto grid w-full max-w-[1360px] grid-cols-2 gap-x-6 gap-y-7 text-sm lg:grid-cols-4 lg:gap-8">
            <div className="col-span-2 flex flex-col gap-2 lg:col-span-1">
              <span className="text-lg font-bold">{center.fullName}</span>
              <span className="opacity-70">
                {center.city}, {center.address}
              </span>
            </div>
            <nav aria-label="Разделы в подвале" className="col-span-2 flex flex-col gap-1 lg:col-span-1">
              <span className="mb-1 font-semibold opacity-60">{ui.footerSections}</span>
              {/* на телефоне ссылки идут рядами, а не длинным столбиком */}
              <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
                {nav.map((l) => (
                  <a key={l.href} href={l.href} className={ROW_LINK}>
                    {t(l.label)}
                  </a>
                ))}
              </div>
            </nav>
            <div className="col-span-2 flex flex-col gap-1 lg:col-span-1">
              <span className="mb-1 font-semibold opacity-60">{ui.footerSocial}</span>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
                <a href={center.instagramUrl} {...ext} className={ROW_LINK}>
                  Instagram
                </a>
                <a href={waLink(center.whatsapp)} {...ext} className={ROW_LINK}>
                  WhatsApp
                </a>
                <a href={center.twoGisUrl} {...ext} className={ROW_LINK}>
                  {ui.twoGis}
                </a>
              </div>
            </div>
            <div className="col-span-2 flex flex-col gap-1 lg:col-span-1">
              <span className="mb-1 font-semibold opacity-60">{ui.footerContacts}</span>
              <div className="flex flex-wrap gap-x-6 lg:flex-col">
                <span className="py-1">{center.phoneDisplay}</span>
                <span className="py-1">{center.hours}</span>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-10 w-full max-w-[1360px] text-xs opacity-50">
            © {year} {center.fullName}
          </p>
        </div>
      </footer>
    </Section>
  );
}
