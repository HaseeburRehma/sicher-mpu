import type { Metadata } from "next";
import Link from "next/link";
import {
  ClosingCta,
  CrossLinkMpu,
  Eyebrow,
  Head,
  Hero,
  Intro,
  ServiceCard,
  Steps,
} from "@/components/am/Sections";
import { amBranchen, amPages } from "@/lib/aggression";

export const metadata: Metadata = {
  title: { absolute: "Aggressionsmanagement & Deeskalation | SicherMPU" },
  description:
    "Professionelles Anti-Aggressions-Training, Deeskalation & Gewaltprävention — individuell, diskret, praxisnah. Auch bei Auflagen und zur MPU. Jetzt Erstgespräch sichern.",
  alternates: { canonical: "/aggressionsmanagement" },
};

export default function AggressionsmanagementPage() {
  return (
    <>
      <Hero
        eyebrow="Aggressionsmanagement · Düsseldorf"
        title={
          <>
            Aggression verstehen. Konflikte entschärfen. <em>Sicher handeln.</em>
          </>
        }
        sub="Ob als gerichtliche oder behördliche Auflage, als Baustein Ihrer MPU-Vorbereitung oder für Ihr Team: Wir bieten professionelles Anti-Aggressions-Training, Deeskalation und Gewaltprävention — individuell, diskret und praxisnah. Keine Standard-Floskeln, keine auswendig gelernten Sätze."
        primary={{ label: "Situation schildern", href: "#situation" }}
        image={{ src: "/images/aggression/hero-uebersicht.jpg", alt: "Ruhiges Gespräch zweier Erwachsener am Tisch" }}
        tall
      />

      <Intro
        lead="Spannungen entstehen überall, wo Menschen aufeinandertreffen — am Schalter, in der Pflege, im Nahverkehr, im Privatleben. Und manchmal steht am Ende eine Auflage, eine MPU oder der Wunsch, endlich anders mit Wut umzugehen."
        body={[
          "Wir begleiten beide Seiten: Menschen, die an ihrem eigenen Umgang mit Aggression arbeiten, und Teams, die in angespannten Situationen handlungsfähig bleiben müssen.",
          "Jedes unserer Programme ist individuell. Wir hören zuerst zu, verstehen Ihre Situation und bauen darauf auf — statt Ihnen ein fertiges Standardprogramm überzustülpen.",
        ]}
      />

      <section className="am-sec am-navy">
        <div className="am-wrap am-stack">
          <Head
            eyebrow="Unsere Programme"
            title={
              <>
                Für Einzelpersonen <em>und Teams.</em>
              </>
            }
          />
          <div className="am-grid3" data-stagger="">
            {amPages.map((p) => (
              <ServiceCard key={p.href} dark kicker={p.kicker} title={p.label} body={p.teaser} href={p.href} />
            ))}
          </div>
          <Link href={amBranchen.href} className="am-textlink" data-reveal="">
            Für Einrichtungen &amp; Branchen: Behörden, Klinik, Pflege, Nahverkehr und Unternehmen{"  "}
            <span className="arrow">→</span>
          </Link>
        </div>
      </section>

      <section className="am-sec">
        <div className="am-wrap am-split">
          <div>
            <Eyebrow>Warum SicherMPU</Eyebrow>
          </div>
          <p className="am-statement" data-reveal="split">
            Wir arbeiten mit erfahrenen Fachleuten, individuell statt pauschal, und diskret. Ihre
            Situation bleibt vertraulich. Auf Wunsch erhalten Sie ein Zertifikat, das Sie etwa bei
            Gericht, MPU oder Bewährungshilfe vorlegen können.
          </p>
        </div>
      </section>

      <section className="am-sec pt0">
        <div className="am-wrap">
          <Steps
            items={[
              { num: "I", t: "Erfahrene Fachleute" },
              { num: "II", t: "Individuell statt pauschal" },
              { num: "III", t: "Diskret & vertraulich", d: "Ihre Situation bleibt vertraulich." },
              {
                num: "IV",
                t: "Zertifikat auf Wunsch",
                d: "Etwa zur Vorlage bei Gericht, MPU oder Bewährungshilfe.",
              },
            ]}
          />
        </div>
      </section>

      <CrossLinkMpu />

      <ClosingCta primary="Kostenfreies Erstgespräch vereinbaren" />
    </>
  );
}
