import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta, Head, Hero, ServiceCard } from "@/components/am/Sections";

export const metadata: Metadata = {
  title: { absolute: "Deeskalations- & Aggressionstraining nach Branche | SicherMPU" },
  description:
    "Training für Behörden, Klinik, Pflege, Nahverkehr & Unternehmen — zugeschnitten auf die Eskalationspunkte Ihrer Branche. Jetzt passendes Training finden.",
  alternates: { canonical: "/branchen" },
};

const scenes = [
  { src: "/images/aggression/branchen-schalter.jpg", cap: "Am Schalter" },
  { src: "/images/aggression/branchen-pflege.jpg", cap: "In der Pflege" },
  { src: "/images/aggression/branchen-nahverkehr.jpg", cap: "Im Nahverkehr" },
];

const branchen = [
  ["01", "Behörden & Jobcenter", "Angespannte Gespräche am Schalter und in der Beratung."],
  ["02", "Klinik", "Notaufnahme, Station, Empfang: Druck rund um die Uhr."],
  ["03", "Pflege", "Nähe, Belastung und herausforderndes Verhalten im Alltag."],
  ["04", "Nahverkehr", "Kontrollen, Fahrgastkontakt, Konflikte im Fahrzeug."],
  ["05", "Unternehmen", "Empfang, Kundenservice und Außendienst."],
  ["06", "Ihre Branche fehlt?", "Wir passen jedes Training auf Ihr Arbeitsfeld an."],
];

export default function Page() {
  return (
    <>
      <Hero
        current="Für Einrichtungen & Branchen"
        eyebrow="Behörden · Klinik · Pflege · Nahverkehr · Unternehmen"
        textOnly
        pb72
        title={
          <>
            Für Ihre Branche — <em>Training, das Ihren Alltag kennt.</em>
          </>
        }
        sub="Jede Branche hat ihre eigenen Eskalationspunkte. Unsere Trainings sind kein Standardprogramm, sondern auf die konkreten Situationen Ihres Arbeitsfeldes zugeschnitten."
        primary={{ label: "Passendes Training finden", href: "#branchen" }}
        secondary={{ label: "Situation schildern", href: "#situation" }}
      />

      <section className="am-sec pt0">
        <div className="am-wrap am-scenes">
          {scenes.map((s, i) => (
            <figure className="am-scene" key={s.cap}>
              <div className="ph" data-reveal="media">
                <Image src={s.src} alt={s.cap} fill sizes="(max-width: 640px) 100vw, 400px" priority={i === 0} />
              </div>
              <figcaption className="am-kick" data-reveal="">
                {s.cap}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="am-sec am-navy" id="branchen" style={{ scrollMarginTop: 88 }}>
        <div className="am-wrap am-stack">
          <Head
            eyebrow="Branchen"
            title={
              <>
                Wo wir <em>trainieren.</em>
              </>
            }
          />
          <div className="am-grid3" data-stagger="">
            {branchen.map(([k, t, b]) => (
              <ServiceCard
                key={k}
                dark
                kicker={k}
                title={t}
                body={b}
                href="#situation"
                link="Passendes Training finden  →"
              />
            ))}
          </div>
        </div>
      </section>

      <ClosingCta primary="Training anfragen" topic="Für Einrichtungen & Branchen" />
    </>
  );
}
