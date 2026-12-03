import type { Metadata } from "next";
import {
  ClosingCta,
  CrossLinkMpu,
  FaqSection,
  Hero,
  Intro,
  List,
  StepsSection,
} from "@/components/am/Sections";

export const metadata: Metadata = {
  title: { absolute: "Anti-Aggressions-Training Düsseldorf | SicherMPU" },
  description:
    "Individuelles Anti-Aggressions-Training — freiwillig, bei Auflagen oder zur MPU. Diskret, praxisnah, mit Zertifikat auf Wunsch. Jetzt kostenfreies Erstgespräch.",
  alternates: { canonical: "/anti-aggressions-training" },
};

const TOPIC = "Anti-Aggressions-Training";

export default function Page() {
  return (
    <>
      <Hero
        current="Anti-Aggressions-Training"
        eyebrow="Für Einzelpersonen · Düsseldorf"
        size="s56"
        title={
          <>
            Anti-Aggressions-Training — <em>professionell, diskret, auf Sie zugeschnitten.</em>
          </>
        }
        sub="Sie möchten Ihren Umgang mit Wut und Aggression verändern — freiwillig, wegen einer Auflage oder als Teil Ihrer MPU-Vorbereitung? Wir begleiten Sie mit einem Programm, das zu Ihrer Situation passt."
        primary={{ label: "Kostenfreies Erstgespräch vereinbaren", href: "#situation" }}
        secondary={{ label: "Situation schildern", href: "#situation" }}
        image={{ src: "/images/aggression/hero-anti-aggressions-training.jpg", alt: "1-zu-1 Sitzung mit einer Beraterin" }}
      />

      <Intro
        lead="Ein Anti-Aggressions-Training ist kein Schuldspruch. Es ist die Chance, Auslöser zu verstehen und die Kontrolle in Situationen zurückzugewinnen, in denen Sie sie bisher verloren haben."
        body={["Bei uns bekommen Sie kein Pauschalprogramm, sondern eine ehrliche, individuelle Begleitung."]}
      />

      <section className="am-sec pt0">
        <div className="am-wrap am-panes" data-stagger="">
          <div className="am-pane am-dark">
            <span className="am-kick">Zielgruppe</span>
            <h2>
              Für wen <em>das Training ist</em>
            </h2>
            <List
              items={[
                "Personen mit einer gerichtlichen oder behördlichen Auflage",
                "MPU-Kandidaten, die das Thema Aggression aufarbeiten müssen",
                "Menschen, die freiwillig an sich arbeiten möchten",
              ]}
            />
          </div>
          <div className="am-pane">
            <span className="am-kick">Leistungen</span>
            <h2>
              Was Sie bei uns <em>bekommen</em>
            </h2>
            <List
              items={[
                "Eine individuelle Analyse Ihrer Situation und Ihrer persönlichen Auslöser",
                "Praktische Strategien für den Moment, bevor es eskaliert",
                "Begleitung durch erfahrene Fachleute, diskret und wertschätzend",
                "Auf Wunsch ein Zertifikat — nutzbar etwa für Gericht, MPU oder Bewährungshilfe",
              ]}
            />
          </div>
        </div>
      </section>

      <StepsSection
        eyebrow="Der Ablauf"
        title={
          <>
            So läuft <em>es ab</em>
          </>
        }
        items={[
          { num: "I", t: "Erstgespräch", d: "Kostenfrei und unverbindlich. Wir verstehen Ihre Situation." },
          { num: "II", t: "Individuelles Programm", d: "Abgestimmt auf Ihr Ziel und Ihre Auflage." },
          { num: "III", t: "Umsetzung & Nachweis", d: "Sie arbeiten an konkreten Strategien, auf Wunsch mit Zertifikat." },
        ]}
      />

      <FaqSection
        items={[
          {
            q: "Wird das Training für meine Auflage anerkannt?",
            a: "Das hängt von der konkreten Auflage ab. Im Erstgespräch klären wir, was in Ihrem Fall gefordert ist und wie wir das abbilden.",
          },
          {
            q: "Ist das Training vertraulich?",
            a: "Ja. Ihre Situation und alles, was Sie uns anvertrauen, bleibt diskret.",
          },
        ]}
      />

      <CrossLinkMpu white />

      <ClosingCta primary="Kostenfreies Erstgespräch vereinbaren" topic={TOPIC} />
    </>
  );
}
