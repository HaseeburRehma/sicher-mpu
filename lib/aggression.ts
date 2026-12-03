// Aggressionsmanagement section — single source for nav dropdown,
// footer links, overview tiles and the enquiry-form topics.

export const amOverview = { label: "Aggressionsmanagement", href: "/aggressionsmanagement" };

export const amPages = [
  {
    href: "/anti-aggressions-training",
    label: "Anti-Aggressions-Training",
    kicker: "01 · Einzelpersonen",
    teaser: "Für Einzelpersonen, freiwillig oder bei Auflagen.",
  },
  {
    href: "/deeskalationstraining",
    label: "Deeskalationstraining",
    kicker: "02 · Teams",
    teaser: "Für Teams, die ruhig bleiben müssen, wenn ein Gespräch kippt.",
  },
  {
    href: "/gewaltpraevention",
    label: "Gewaltprävention",
    kicker: "03 · Mitarbeitende",
    teaser: "Schutz für alle, die mit Menschen arbeiten.",
  },
  {
    href: "/interventionstraining",
    label: "Interventionstraining",
    kicker: "04 · Teams",
    teaser: "Sicher eingreifen, wenn Reden nicht mehr reicht.",
  },
  {
    href: "/gefaehrdungsbeurteilung",
    label: "Gefährdungsbeurteilung",
    kicker: "05 · Einrichtungen",
    teaser: "Risiken erkennen, bevor etwas passiert.",
  },
  {
    href: "/online-kurs",
    label: "Online-Kurs „Klar bleiben“",
    kicker: "06 · Online",
    teaser: "Selbstcoaching, bequem von zuhause.",
  },
] as const;

export const amBranchen = { href: "/branchen", label: "Für Einrichtungen & Branchen" };

export const amTopics = [
  ...amPages.map((p) => p.label),
  amBranchen.label,
  "MPU-Vorbereitung",
  "Sonstiges",
];
