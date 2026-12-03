import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import EnquiryForm from "@/components/am/EnquiryForm";
import Faq from "@/components/am/Faq";
import { site } from "@/lib/site";
import { amOverview } from "@/lib/aggression";

type Cta = { label: string; href: string };

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="am-eyebrow" data-reveal="">
      {children}
    </span>
  );
}

function Btn({ cta, kind }: { cta: Cta; kind: "primary" | "secondary" }) {
  const cls = `btn btn-${kind}`;
  const inner = (
    <>
      {cta.label} <span className="arrow">→</span>
    </>
  );
  return cta.href.startsWith("/") ? (
    <Link href={cta.href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={cta.href} className={cls}>
      {inner}
    </a>
  );
}

/** Breadcrumb + hero. `current` omitted = overview page itself. */
export function Hero({
  current,
  eyebrow,
  title,
  sub,
  primary,
  secondary = { label: "Kostenfreies Erstgespräch", href: "#situation" },
  image,
  tall,
  aside,
  textOnly,
  size,
  pb72,
}: {
  current?: string;
  eyebrow: string;
  title: ReactNode;
  sub: string;
  primary: Cta;
  secondary?: Cta;
  image?: { src: string; alt: string };
  tall?: boolean;
  aside?: ReactNode;
  textOnly?: boolean;
  size?: "s56" | "s50";
  pb72?: boolean;
}) {
  const crumbs = [
    { name: "Start", item: site.url },
    { name: amOverview.label, item: site.url + amOverview.href },
    ...(current ? [{ name: current }] : []),
  ];
  const rowCls = `am-hero-row${textOnly ? " no-media" : ""}${aside ? " with-facts" : ""}`;

  return (
    <section className={`am-hero${pb72 ? " pb72" : ""}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
        }}
      />
      <div className="am-wrap">
        <nav className="am-crumb" aria-label="Brotkrumen" data-reveal="">
          <Link href="/">Start</Link>
          <span aria-hidden>/</span>
          {current ? (
            <>
              <Link href={amOverview.href}>{amOverview.label}</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">{current}</span>
            </>
          ) : (
            <span aria-current="page">{amOverview.label}</span>
          )}
        </nav>

        <div className={rowCls}>
          <div className="am-hero-text">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className={`am-h1${size ? " " + size : ""}`} data-reveal="split">
              {title}
            </h1>
            <p className="am-hero-sub" data-reveal="" data-delay="0.25">
              {sub}
            </p>
            <div className="am-btns" data-reveal="" data-delay="0.4">
              <Btn cta={primary} kind="primary" />
              <Btn cta={secondary} kind="secondary" />
            </div>
          </div>
          {image && (
            <div className={`am-hero-media${tall ? " tall" : ""}`} data-reveal="media">
              <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 980px) 100vw, 500px" />
            </div>
          )}
          {aside}
        </div>
      </div>
    </section>
  );
}

export function Intro({ lead, body }: { lead: string; body: string[] }) {
  return (
    <section className="am-intro">
      <div className="am-wrap">
        <div className="am-intro-text">
          <p className="am-lead" data-reveal="">
            {lead}
          </p>
          <div className="am-body" data-stagger="">
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Head({ eyebrow, title }: { eyebrow: string; title: ReactNode }) {
  return (
    <div className="am-head">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="am-h2" data-reveal="split">
        {title}
      </h2>
    </div>
  );
}

export function ServiceCard({
  kicker,
  title,
  body,
  href,
  dark,
  link = "Mehr erfahren  →",
}: {
  kicker: string;
  title: string;
  body: string;
  href?: string;
  dark?: boolean;
  link?: string;
}) {
  const content = (
    <>
      <span className="kicker">{kicker}</span>
      <h3 className="title">{title}</h3>
      <p className="body">{body}</p>
      {href && link && (
        <span className="more">
          {link.replace(/\s*→$/, "")}
          {"  "}
          <span className="arrow">→</span>
        </span>
      )}
    </>
  );
  const cls = `am-card${dark ? " am-dark" : ""}`;
  return href ? (
    <Link href={href} className={cls}>
      {content}
    </Link>
  ) : (
    <div className={cls}>{content}</div>
  );
}

export type Step = { num: string; t: string; d?: string };

export function Steps({ items }: { items: Step[] }) {
  return (
    <div className="am-steps" style={{ ["--cols" as string]: items.length }} data-stagger="">
      {items.map((s) => (
        <div className="am-step" key={s.num}>
          <span className="num">{s.num}</span>
          <h3 className="t">{s.t}</h3>
          {s.d && <p className="d">{s.d}</p>}
        </div>
      ))}
    </div>
  );
}

/** Overview: tint section. Anti-Aggressions-Training: white, no top padding. */
export function CrossLinkMpu({ white }: { white?: boolean }) {
  return (
    <section className={white ? "am-sec pt0" : "am-sec am-tint"}>
      <div className="am-wrap am-stack">
        <div className="am-head-split">
          <Head
            eyebrow="Verknüpft mit Ihrer MPU"
            title={
              <>
                Aggression als <em>MPU-Thema.</em>
              </>
            }
          />
          <p data-reveal="">
            Anti-Aggressions-Training ist häufig eine Auflage im MPU-Verfahren. Wir verbinden
            beides in einer Begleitung.
          </p>
        </div>
        <div className="am-grid2" data-stagger="">
          <ServiceCard
            kicker="MPU · Vollbegleitung"
            title="MPU Beratung 1-zu-1"
            body="Persönliche Vollbegleitung durch Anwälte, Ärzte und Psychologen. Aktenanalyse, Vorbereitung, Prüfungssimulation, Restzahlung erst nach Bestehen."
            href="/beratung"
          />
          <ServiceCard
            kicker="MPU · Selbstvorbereitung"
            title="MPU Nachhilfe"
            body="Fokussiertes Coaching für Selbstvorbereiter. Inhaltliche Übung, Prüfungssimulation, gezielte Aufarbeitung einzelner Themen."
            href="/nachhilfe"
          />
        </div>
      </div>
    </section>
  );
}

/** Closing CTA + "Situation schildern" enquiry form (anchor #situation). */
export function ClosingCta({ primary, topic }: { primary: string; topic?: string }) {
  return (
    <section className="am-sec am-tint" id="situation" style={{ scrollMarginTop: 88 }}>
      <div className="am-wrap am-cta-row">
        <div className="am-cta">
          <Eyebrow>Nächster Schritt</Eyebrow>
          <h2 className="am-h2" data-reveal="split">
            Situation <em>schildern.</em>
          </h2>
          <p data-reveal="">
            Erzählen Sie uns Ihre Situation — im kostenfreien Erstgespräch finden wir heraus, was
            zu Ihnen passt.
          </p>
          <div className="am-btns" data-reveal="">
            <a href="#am-vorname" className="btn btn-primary">
              {primary} <span className="arrow">→</span>
            </a>
            <a href={`tel:${site.phoneE164}`} className="btn btn-secondary">
              {site.phone}
            </a>
          </div>
        </div>
        <div data-reveal="">
          <EnquiryForm topic={topic} />
        </div>
      </div>
    </section>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="am-list" data-stagger="">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

/** Head left (440px) + "+" list right — "Das lernt Ihr Team" / "Inhalte". */
export function ListSection({
  eyebrow,
  title,
  items,
  navy,
}: {
  eyebrow: string;
  title: ReactNode;
  items: string[];
  navy?: boolean;
}) {
  return (
    <section className={navy ? "am-sec am-navy" : "am-sec pt0"}>
      <div className="am-wrap am-split w440">
        <Head eyebrow={eyebrow} title={title} />
        <List items={items} />
      </div>
    </section>
  );
}

export function FormatSection() {
  return (
    <section className="am-sec am-tint">
      <div className="am-wrap am-split w440">
        <Head eyebrow="Inhouse" title={<em>Format</em>} />
        <p className="am-format-text" data-reveal="">
          Inhouse-Training direkt bei Ihnen vor Ort, individuell auf Ihre Einrichtung und Ihre
          typischen Situationen angepasst. Kein Standardprogramm von der Stange.
        </p>
      </div>
    </section>
  );
}

export function StepsSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: ReactNode;
  items: Step[];
}) {
  return (
    <section className="am-sec am-navy">
      <div className="am-wrap am-stack">
        <Head eyebrow={eyebrow} title={title} />
        <Steps items={items} />
      </div>
    </section>
  );
}

export function FaqSection({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="am-sec">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((i) => ({
            "@type": "Question",
            name: i.q,
            acceptedAnswer: { "@type": "Answer", text: i.a },
          })),
        }}
      />
      <div className="am-wrap am-split">
        <Head
          eyebrow="FAQ"
          title={
            <>
              Häufige <em>Fragen.</em>
            </>
          }
        />
        <Faq items={items} />
      </div>
    </section>
  );
}
