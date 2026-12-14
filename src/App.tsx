import type { ComponentType } from "react";
import { site, type SectionId } from "./site.config";
import { LocaleProvider } from "./lib/i18n";
import { Header } from "./components/sections/Header";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Process } from "./components/sections/Process";
import { Directions } from "./components/sections/Directions";
import { Gallery } from "./components/sections/Gallery";
import { Results } from "./components/sections/Results";
import { Teachers } from "./components/sections/Teachers";
import { Reviews } from "./components/sections/Reviews";
import { Faq } from "./components/sections/Faq";
import { Contacts } from "./components/sections/Contacts";
import { Finale } from "./components/sections/Finale";
import { MobileBar } from "./components/sections/MobileBar";

const SECTIONS: Record<SectionId, ComponentType> = {
  hero: Hero,
  about: About,
  process: Process,
  directions: Directions,
  gallery: Gallery,
  results: Results,
  teachers: Teachers,
  reviews: Reviews,
  faq: Faq,
  contacts: Contacts,
};

export default function App() {
  return (
    <LocaleProvider>
      <Header />
      <main>
        {site.sections.map((id) => {
          const S = SECTIONS[id];
          return <S key={id} />;
        })}
      </main>
      <Finale />
      <MobileBar />
    </LocaleProvider>
  );
}
