import type { Metadata } from "next";
import { ClosingCta, FaqSection, FormatSection, Hero, Intro, ListSection } from "@/components/am/Sections";

export const metadata: Metadata = {
  title: { absolute: "Deeskalationstraining für Teams | SicherMPU" },
  description:
    "Inhouse-Deeskalationstraining — Eskalationen früh erkennen, souverän reagieren, ruhig bleiben. Praxisnah & auf Ihre Einrichtung zugeschnitten. Jetzt anfragen.",
  alternates: { canonical: "/deeskalationstraining" },
};

export default function Page() {
  return (
    <>
      <Hero
        current="Deeskalationstraining"
        eyebrow="Für Teams & Einrichtungen"
        size="s56"
        title={
          <>
            Deeskalationstraining — <em>handlungsfähig bleiben, wenn ein Gespräch kippt.</em>
          </>
        }
        sub="Wir trainieren Ihr Team, Eskalationen früh zu erkennen, souverän zu reagieren und auch unter Druck ruhig zu bleiben — praxisnah und auf Ihren Arbeitsalltag zugeschnitten."
        primary={{ label: "Training anfragen", href: "#situation" }}
        secondary={{ label: "Situation schildern", href: "#situation" }}
        image={{ src: "/images/aggression/hero-deeskalationstraining.jpg", alt: "Teamtraining mit Pflegekräften" }}
      />
      <Intro
        lead="Angespannte Situationen entstehen überall, wo Menschen auf Menschen treffen — am Schalter, in der Pflege, im Jobcenter, im Nahverkehr."
        body={[
          "Der Unterschied zwischen einem gelösten und einem eskalierten Konflikt liegt oft in wenigen Sekunden und den richtigen Reaktionen. Genau die trainieren wir.",
        ]}
      />
      <ListSection
        eyebrow="Inhalte"
        title={
          <>
            Das lernt <em>Ihr Team</em>
          </>
        }
        items={[
          "Eskalationsdynamiken verstehen — wie Konflikte entstehen und sich hochschaukeln",
          "Frühwarnzeichen erkennen und Gespräche rechtzeitig abfangen",
          "Unter Stress handlungsfähig und ruhig bleiben",
          "Sichere Gesprächsführung und kontrollierter Gesprächsabbruch",
        ]}
      />
      <FormatSection />
      <FaqSection
        items={[
          {
            q: "Wie viele Teilnehmende sind sinnvoll?",
            a: "Das stimmen wir auf Ihre Einrichtung ab — meist in kleinen Gruppen, damit jede und jeder üben kann.",
          },
          {
            q: "Wird das Training auf unsere Branche angepasst?",
            a: "Ja. Wir arbeiten mit Situationen aus Ihrem echten Arbeitsalltag.",
          },
        ]}
      />
      <ClosingCta primary="Training anfragen" topic="Deeskalationstraining" />
    </>
  );
}
