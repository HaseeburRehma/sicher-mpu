import type { Metadata } from "next";
import { ClosingCta, Hero, Intro, ListSection } from "@/components/am/Sections";

export const metadata: Metadata = {
  title: { absolute: "Interventionstraining — sicher eingreifen | SicherMPU" },
  description:
    "Interventionstraining für Teams — Eigensicherung, Teamintervention, rechtlicher Rahmen (Notwehr, Nothilfe) und Dokumentation. Jetzt Training anfragen.",
  alternates: { canonical: "/interventionstraining" },
};

export default function Page() {
  return (
    <>
      <Hero
        current="Interventionstraining"
        eyebrow="Für Teams · Eigensicherung"
        size="s56"
        title={
          <>
            Interventionstraining — <em>sicher eingreifen, sich und andere schützen.</em>
          </>
        }
        sub="Wenn Deeskalation nicht mehr greift, zählt sicheres Handeln. Wir trainieren Ihr Team in Eigensicherung, abgestimmter Teamintervention und dem rechtlich sicheren Rahmen."
        primary={{ label: "Training anfragen", href: "#situation" }}
        secondary={{ label: "Situation schildern", href: "#situation" }}
        image={{ src: "/images/aggression/hero-interventionstraining.jpg", alt: "Teamtraining zur Eigensicherung" }}
      />
      <Intro
        lead="Nicht jede Situation lässt sich mit Worten lösen. Für die Fälle, in denen eingegriffen werden muss, braucht Ihr Team Sicherheit — körperlich, im Ablauf und rechtlich."
        body={["Genau das vermitteln wir, ruhig und verantwortungsvoll."]}
      />
      <ListSection
        navy
        eyebrow="Interventionstraining"
        title={<em>Inhalte</em>}
        items={[
          "Eigensicherung und Schutz der eigenen Person",
          "Abgestimmte Intervention im Team",
          "Rechtlicher Rahmen: Notwehr, Nothilfe, Verhältnismäßigkeit",
          "Richtige Dokumentation nach einem Vorfall",
        ]}
      />
      <ClosingCta primary="Training anfragen" topic="Interventionstraining" />
    </>
  );
}
