import type { Metadata } from "next";
import { ClosingCta, FormatSection, Hero, Intro, ListSection } from "@/components/am/Sections";

export const metadata: Metadata = {
  title: { absolute: "Gewaltprävention am Arbeitsplatz | SicherMPU" },
  description:
    "Gewaltprävention für Mitarbeitende mit Publikumskontakt — Gefahren früh erkennen, sicher handeln, sich und andere schützen. Inhouse & praxisnah. Jetzt Training anfragen.",
  alternates: { canonical: "/gewaltpraevention" },
};

export default function Page() {
  return (
    <>
      <Hero
        current="Gewaltprävention"
        eyebrow="Für Mitarbeitende mit Publikumskontakt"
        size="s56"
        title={
          <>
            Gewaltprävention — <em>Schutz für alle, die mit Menschen arbeiten.</em>
          </>
        }
        sub="Wir stärken Mitarbeitende mit Publikumskontakt darin, Gefahren früh zu erkennen, souverän zu handeln und sich und andere zu schützen — praxisnah und auf Ihren Arbeitsplatz zugeschnitten."
        primary={{ label: "Training anfragen", href: "#situation" }}
        secondary={{ label: "Situation schildern", href: "#situation" }}
        image={{ src: "/images/aggression/hero-gewaltpraevention.jpg", alt: "Training für Verwaltungsmitarbeitende am Schalter" }}
      />
      <Intro
        lead="Wer täglich mit Menschen arbeitet, erlebt auch angespannte Momente — am Empfang, in der Beratung, im Außendienst."
        body={[
          "Gewaltprävention sorgt dafür, dass aus Spannung keine Gefahr wird: mit klaren Abläufen, sicherem Verhalten und einem Team, das sich aufeinander verlassen kann.",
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
          "Gefährliche Situationen früh erkennen und richtig einschätzen",
          "Sicheres Verhalten am Arbeitsplatz und im Kundenkontakt",
          "Klare Abläufe für den Ernstfall im Team",
          "Nachsorge und Dokumentation nach einem Vorfall",
        ]}
      />
      <FormatSection />
      <ClosingCta primary="Training anfragen" topic="Gewaltprävention" />
    </>
  );
}
