import type { Metadata } from "next";
import { ClosingCta, Head, Hero, Intro, List } from "@/components/am/Sections";

export const metadata: Metadata = {
  title: { absolute: "Online-Kurs gegen Wut & Aggression | SicherMPU" },
  description:
    "„Klar bleiben“ — Online-Selbstcoaching bei Wut & Aggression. Über 20 Module, 4-Wochen-Plan, optional Zertifikat & Coaching. Flexibel von zuhause.",
  alternates: { canonical: "/online-kurs" },
};

const TOPIC = "Online-Kurs „Klar bleiben“";

// Prices are not confirmed by the client yet — keep "Preis folgt" (per Figma + brief).
export default function Page() {
  return (
    <>
      <Hero
        current="Online-Kurs „Klar bleiben“"
        eyebrow="Online · Selbstcoaching"
        size="s56"
        title={
          <>
            „Klar bleiben“ — <em>Ihr Online-Kurs gegen Wut und Aggression.</em>
          </>
        }
        sub="Arbeiten Sie in Ihrem Tempo an Ihrem Umgang mit Wut — von zuhause, wann es für Sie passt. Über 20 Module, ein klarer Vier-Wochen-Plan und praktische Übungen für den Alltag."
        primary={{ label: "Zum Kurs", href: "#angebot" }}
        secondary={{ label: "Situation schildern", href: "#situation" }}
        image={{ src: "/images/aggression/hero-online-kurs.jpg", alt: "Person arbeitet zuhause entspannt am Laptop" }}
      />
      <Intro
        lead="Nicht jeder möchte oder kann vor Ort kommen. Mit „Klar bleiben“ arbeiten Sie eigenständig und flexibel an sich — strukturiert, verständlich und mit echten Werkzeugen für den Alltag."
        body={["Auf Wunsch ergänzt um ein persönliches Coaching und ein Zertifikat."]}
      />
      <section className="am-sec pt0" id="angebot" style={{ scrollMarginTop: 100 }}>
        <div className="am-wrap am-offer-row">
          <div className="am-head" style={{ gap: 20 }}>
            <Head
              eyebrow="Kursinhalt"
              title={
                <>
                  Das ist <em>enthalten</em>
                </>
              }
            />
            <div style={{ paddingTop: 12, width: "100%" }}>
              <List
                items={[
                  "Über 20 Module als Selbstcoaching",
                  "Ein strukturierter Vier-Wochen-Plan",
                  "Praktische Übungen für den Alltag",
                  "Optional: Zertifikat + persönliches Coaching (nutzbar etwa für Gericht/MPU)",
                ]}
              />
            </div>
          </div>
          <div className="am-offers" data-stagger="">
            <div className="am-offer am-dark">
              <span className="am-kick">Kurs</span>
              <h3>„Klar bleiben“</h3>
              <p>Über 20 Module, Vier-Wochen-Plan, praktische Übungen für den Alltag.</p>
              <div className="price">
                <b>Preis folgt</b> einmalig
              </div>
              <a href="#situation" className="btn btn-primary">
                Zum Kurs <span className="arrow">→</span>
              </a>
            </div>
            <div className="am-offer">
              <span className="am-kick">Optional</span>
              <h3>
                Zertifikat + persönliches <em>Coaching</em>
              </h3>
              <p>Persönliche Begleitung zum Kurs, auf Wunsch mit Zertifikat.</p>
              <div className="price">
                <b>Preis folgt</b> einmalig
              </div>
            </div>
          </div>
        </div>
      </section>
      <ClosingCta primary="Zum Kurs" topic={TOPIC} />
    </>
  );
}
