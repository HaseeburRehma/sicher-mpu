import type { Metadata } from "next";
import { ClosingCta, Hero, Intro, StepsSection } from "@/components/am/Sections";

export const metadata: Metadata = {
  title: { absolute: "Gefährdungsbeurteilung & Sicherheitskonzepte | SicherMPU" },
  description:
    "Wir analysieren Arbeitsplätze & Abläufe auf Gefährdungen und entwickeln konkrete Schutzmaßnahmen und Sicherheitskonzepte. Jetzt Situation schildern.",
  alternates: { canonical: "/gefaehrdungsbeurteilung" },
};

const facts = [
  ["Analyse", "Arbeitsplätze & Abläufe"],
  ["Ergebnis", "Konkrete Schutzmaßnahmen"],
  ["Umfang", "Arbeitsplatz bis Gesamtkonzept"],
  ["Erstgespräch", "Kostenfrei"],
];

export default function Page() {
  return (
    <>
      <Hero
        current="Gefährdungsbeurteilung"
        eyebrow="Für Einrichtungen & Unternehmen"
        size="s50"
        title={
          <>
            Gefährdungsbeurteilung &amp; Sicherheitskonzepte —{" "}
            <em>Risiken erkennen, bevor sie zum Problem werden.</em>
          </>
        }
        sub="Wir analysieren Ihre Arbeitsplätze und Abläufe auf Gefährdungspotenziale und entwickeln konkrete Schutzmaßnahmen — vom einzelnen Arbeitsplatz bis zum Gesamtkonzept."
        primary={{ label: "Situation schildern", href: "#situation" }}
        aside={
          <dl className="am-facts" data-reveal="">
            {facts.map(([k, v]) => (
              <div className="am-fact" key={k}>
                <dt className="k">{k}</dt>
                <dd className="v">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <Intro
        lead="Sicherheit beginnt mit einem ehrlichen Blick auf die Realität. Wo entstehen Risiken? Wo sind Mitarbeitende allein? Wo fehlen Rückzugswege?"
        body={[
          "Wir gehen Ihre Arbeitsplätze und Abläufe gemeinsam mit Ihnen durch, machen Gefährdungen sichtbar und leiten daraus Maßnahmen ab, die im Alltag wirklich funktionieren.",
        ]}
      />
      <StepsSection
        eyebrow="Vorgehen"
        title={
          <>
            Vom Arbeitsplatz <em>zum Gesamtkonzept.</em>
          </>
        }
        items={[
          { num: "I", t: "Analyse vor Ort", d: "Arbeitsplätze, Abläufe und typische Konfliktsituationen." },
          { num: "II", t: "Bewertung", d: "Gefährdungen einordnen und priorisieren." },
          { num: "III", t: "Schutzmaßnahmen", d: "Baulich, organisatorisch und personell." },
          {
            num: "IV",
            t: "Sicherheitskonzept",
            d: "Dokumentiert und umsetzbar, vom einzelnen Arbeitsplatz bis zum Gesamtkonzept.",
          },
        ]}
      />
      <ClosingCta primary="Situation schildern" topic="Gefährdungsbeurteilung" />
    </>
  );
}
