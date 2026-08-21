/**
 * Al-Tina — single source of truth for business information and page copy.
 *
 * Everything a non-developer might need to change lives in this file.
 *
 * Anything not yet confirmed uses `null` rather than a bracketed placeholder.
 * Components check for `null` and either omit that row entirely or fall back
 * to a clean, non-clickable line of text — so nothing bracketed ever reaches
 * the rendered page. Search this file for `null as` to find every one of
 * these outstanding items.
 */

/* -------------------------------------------------------------------------
 * Business information
 * ---------------------------------------------------------------------- */

export const business = {
  name: "Al-Tina",
  parent: "A service brand of Tina Alliance Ltd.",
  legalName: "Tina Alliance Ltd.",
  tagline: "Alberta healthcare operations advisory",

  phone: {
    display: "+1 (587) 966-9624",
    href: "tel:+15879669624",
  },

  email: {
    display: "contact@al-tina.ca",
    href: "mailto:contact@al-tina.ca",
  },

  /** While `href` is null, LinkedIn renders as plain text — never a dead link. */
  linkedin: {
    display: "LinkedIn",
    href: null as string | null,
  },

  location: {
    city: "Calgary",
    province: "Alberta",
    country: "Canada",
    display: "Calgary, Alberta",
    /** Only set this if a street address is meant to be public. */
    address: null as string | null,
  },

  registration: {
    label: "Business registration",
    number: null as string | null,
  },

  /** A short, honest line for the footer while a formal privacy policy is pending. */
  privacyNote: "Privacy information available on request.",

  domain: "al-tina.ca",

  /**
   * `public/al-tina.png` IS a genuine transparent PNG (confirmed by alpha
   * channel inspection) — not a mockup. It's left null anyway because its
   * format doesn't fit the header/footer slot: it's a single flat image with
   * the shield, "Al-Tina" wordmark and tagline stacked vertically for
   * large-format display, so squeezed into the current 44–48px inline badge
   * the fine-print tagline (~19px tall at native resolution) becomes
   * illegible. It also bakes in one fixed dark-green stroke colour with no
   * light/dark variant — that green has only ~1.6:1 contrast against the
   * dark footer background, versus 8.4:1 on the light header, so it would
   * nearly disappear in the footer. The current SVG lockup adapts colour via
   * `currentColor` and stays crisp at any size, which a static raster can't
   * do without a second colour variant. See public/README.md for what a
   * usable replacement needs to look like.
   */
  logoSrc: null as string | null,

  /** Real founder portrait, supplied as public/founder.jpg. */
  founderPortraitSrc: "/founder.jpg" as string | null,
} as const;

/**
 * Canonical origin used by metadata, the sitemap and robots.txt.
 * Falls back to a reserved `.example` host (can never resolve to a real
 * site) if `business.domain` is ever cleared back to a placeholder.
 */
export const domainIsPlaceholder = business.domain.includes("[");

export const siteUrl = domainIsPlaceholder
  ? "https://al-tina.example"
  : `https://${business.domain}`;

/**
 * Title, board certifications and licensure standing were supplied by the
 * client for publication in this revision and are treated as confirmed.
 * Change them only on the client's instruction — they are regulated
 * professional claims, not editorial copy.
 */
export const founder = {
  name: "Usama (Sam) Algamli",
  shortName: "Sam",
  role: "Founder & Principal Consultant",
  standing: "Provisional Pharmacist, Alberta",
  credentials: "BCPP, BCOP, PMP®, RAC-Drugs" as string | null,
  registration: null as string | null,
  /** Optional extra biography paragraph. Omitted from the page while null. */
  biographyNote: null as string | null,
} as const;

/* -------------------------------------------------------------------------
 * Navigation
 * ---------------------------------------------------------------------- */

export const navigation = [
  { label: "Services", href: "#services" },
  { label: "Founder", href: "#founder" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Contact", href: "#contact" },
] as const;

/* -------------------------------------------------------------------------
 * Hero
 * ---------------------------------------------------------------------- */

export const hero = {
  label: "Calgary, Alberta · Healthcare Operations Consulting",
  headline: "Better Systems for Pharmacies and Clinics",
  body: "Al-Tina helps Alberta community pharmacies and physician clinics improve workflow, organize documentation, strengthen clinical-service processes, and prepare records for audits and reviews.",
  primaryCta: { label: "Contact Al-Tina", href: "#contact" },
  secondaryCta: { label: "Explore Services", href: "#services" },
  credibility: ["Founder-led", "Alberta-based", "Confidential by design"],
} as const;

/* -------------------------------------------------------------------------
 * Services
 * ---------------------------------------------------------------------- */

export type Service = {
  number: string;
  title: string;
  summary: string;
  problem: string;
  work: string;
  outcome: string;
  /** Optional boundary wording, rendered under the facets when present. */
  safeguard?: string;
};

export const services = {
  label: "Services",
  headline: "Six areas of work.",
  intro:
    "Engagements usually start in one area and expand into others as the picture gets clearer. Each is scoped to your organization.",
  items: [
    {
      number: "01",
      title: "Billing Support",
      summary:
        "Structured billing workflows, supporting documentation, claim organization, reconciliation processes, and administrative optimization.",
      problem:
        "Billing tasks are handled inconsistently, and the documentation behind a claim isn't always organized before it goes out.",
      work: "We structure the billing workflow, organize supporting documentation, and build a reconciliation process the team can repeat.",
      outcome: "A steadier billing process with fewer administrative gaps.",
    },
    {
      number: "02",
      title: "Clinical Documentation",
      summary:
        "Standardized templates, documentation workflows, SOPs, record organization, and systems designed for consistency and efficient retrieval.",
      problem:
        "Documentation varies by staff member, and records aren't always easy to find when they're needed.",
      work: "We build standardized templates and documentation workflows, with SOPs that reflect how records are actually produced.",
      outcome: "Consistent documentation, organized for efficient retrieval.",
    },
    {
      number: "03",
      title: "Patient Communication",
      summary:
        "Structured processes for patient outreach, follow-ups, recalls, appointment coordination, and healthcare-service communication.",
      problem:
        "Outreach, follow-ups and recalls depend on memory rather than a defined process.",
      work: "We structure the workflows behind patient outreach, follow-ups, recalls and appointment coordination.",
      outcome: "A more consistent, dependable communication process for patients and staff alike.",
    },
    {
      number: "04",
      title: "Audit Readiness",
      summary:
        "Organization, indexing, and review of existing documentation to improve record retrieval and preparedness for audits and reviews.",
      problem:
        "Documentation is scattered across systems, and preparation only starts once an audit date is already set.",
      work: "We organize, index, and review existing documentation ahead of time, not under pressure.",
      outcome: "Faster record retrieval and calmer preparation when an audit or review arrives.",
      safeguard:
        "Al-Tina organizes and indexes existing records and identifies apparent documentation gaps for the organization’s review. It does not alter, backdate, fabricate, or recreate records or guarantee audit outcomes.",
    },
    {
      number: "05",
      title: "Insurance Due Diligence",
      summary:
        "Review and organization of payer requirements, coverage criteria, supporting documentation, and insurance-related administrative workflows.",
      problem:
        "Payer requirements and coverage criteria tend to get reviewed reactively, often after a claim has already gone out.",
      work: "We review and organize payer requirements, coverage criteria, and the supporting documentation behind them.",
      outcome: "A clearer, better-organized insurance administrative workflow.",
    },
    {
      number: "06",
      title: "Special Authorization Support",
      summary:
        "Workflows for identifying authorization requirements, assembling supporting documentation, tracking requests, and managing follow-up.",
      problem:
        "Authorization requirements are identified late, and requests stall without a clear tracking process.",
      work: "We build workflows to identify authorization requirements, assemble supporting documentation, and track requests through to follow-up.",
      outcome: "A defined process for authorization requests, from identification through follow-up.",
    },
  ] satisfies Service[],
} as const;

/** Short, subtle line summarizing what changes across engagements — not a repeat of the six service rows. */
export const outcomesStrip = {
  label: "Typical outcomes",
  items: [
    "Clearer documentation",
    "Standardized workflows",
    "Faster record retrieval",
    "More consistent team execution",
  ],
} as const;

/**
 * Two short, audience-specific service framings — kept out of the main
 * six-item list (which stays audience-neutral) and shown once, briefly, at
 * the end of Services. Each pairs a heading with a single restrained
 * regulatory clarification so neither audience reads the six core services
 * as a substitute for licensed clinical judgment.
 */
export const audienceFocus = [
  {
    title: "Pharmacy Operations & Clinical-Service Support",
    body: "Practical support for care-plan workflows, follow-ups, medication-review processes, documentation templates, SOPs, team responsibilities, and operational consistency.",
    note: "Regulated patient-care services are provided only through appropriately licensed pharmacies and by professionals working within their authorization and supervision requirements.",
  },
  {
    title: "Physician Clinic Documentation & Billing Workflow Support",
    body: "Support for encounter-documentation workflows, administrative billing processes, patient follow-up systems, record organization, SOPs, and staff responsibilities.",
    note: "Physicians retain responsibility for clinical judgment, the accuracy and completeness of patient records, billing-code selection, and claims submitted.",
  },
] as const;

/* -------------------------------------------------------------------------
 * Founder
 * ---------------------------------------------------------------------- */

export const founderSection = {
  label: "Founder",
  headline: "Healthcare operations consulting informed by clinical pharmacy experience.",
  body: [
    "Al-Tina is led by Usama (Sam) Algamli, based in Calgary. The perspective behind the work comes from a clinical pharmacy background — an understanding of healthcare operations built from firsthand experience inside them, not from observing them at a distance.",
    "That matters in practice. Recommendations are made with an understanding of what a dispensary or clinic can realistically absorb during a working day, what staff will maintain once the engagement ends, and where a well-intentioned process quietly falls apart.",
  ],
  /**
   * One assurance statement in place of three separately headed blocks. It
   * must keep all three commitments intact: Sam personally leads discovery
   * and shapes the approach, he stays accountable through implementation,
   * and client identity is private by default.
   */
  assurance:
    "Every engagement is founder-led. Sam personally leads discovery, shapes the operational approach, and stays directly accountable through implementation. Client identities and internal operations are treated as private by default.",
} as const;

/**
 * Professional standing, grouped by weight of evidence. The three groups are
 * deliberately NOT interchangeable and must not be merged or relabelled:
 *
 *   certifications — earned, examined, and time-bound by an issuing body
 *   registration   — current licensure standing with a regulator
 *   training       — course completion only; never described as certification
 *   recognition    — invited service and appointments, not credentials
 *
 * Every entry below was supplied by the client for publication.
 *
 * Credential and certificate numbers (PMP, BPS, ACP, TCPS, PHIA) are held by
 * the client and are deliberately NOT published here. The Syndicate of Iraqi
 * Pharmacists registration is also omitted: the supplied document carried a
 * 2025-12-31 expiry, so it does not establish current standing. That is a
 * limit of the document only — it says nothing about the registration
 * itself, and the site must not characterise it either way.
 */
export const professionalStanding = {
  label: "Professional standing",

  certifications: {
    title: "Professional certifications",
    items: [
      {
        code: "RAC-Drugs",
        name: "Regulatory Affairs Certification (Drugs)",
        issuer: "RAPS",
        validity: "Earned 2026",
      },
      {
        code: "PMP®",
        name: "Project Management Professional",
        issuer: "PMI",
        validity: "Valid 2026–2029",
      },
      {
        code: "BCOP",
        name: "Board-Certified Oncology Pharmacist",
        issuer: "BPS",
        validity: "Active through December 31, 2032",
      },
      {
        code: "BCPP",
        name: "Board-Certified Psychiatric Pharmacist",
        issuer: "BPS",
        validity: "Active through December 31, 2032",
      },
    ],
  },

  registration: {
    title: "Professional registration",
    items: [
      {
        name: "Provisional Pharmacist",
        issuer: "Alberta College of Pharmacy",
        /* Stands in for the removed category heading: this is what keeps the
           row from reading as a fifth certification. */
        meta: "Professional registration",
      },
    ],
  },

  training: [
    {
      title: "Selected professional training",
      items: [
        "ICH E6(R3) Good Clinical Practice — valid through July 14, 2028",
        "TCPS 2: CORE-2022 — Canadian research ethics",
        "ACP Professionalism: Leadership, Communication & Collaboration",
        "Pharmaceutical Care of Asthmatic Patients — 10 CME credits",
      ],
    },
    {
      title: "Privacy and access training",
      items: [
        "Access and Privacy in the Government of Saskatchewan — Government of Saskatchewan",
        "FOIPPA Foundations: Privacy and Access Fundamentals",
        "Manitoba PHIA Online Training — Administrator Version",
        "Manitoba PHIA Online Training — Direct PHI Version",
        "Privacy Legislation Training — BIS Safety Training, covering FOIP, PIPEDA, and PIPA",
      ],
    },
  ],

  /**
   * Shown in the disclosure summary, not below it — the qualifier has to be
   * readable while the group is collapsed, which is its default state.
   * Never to be relabelled as certification.
   */
  trainingNote: "Coursework and continuing education, not certifications.",

  recognition: {
    title: "Professional recognition & service",
    note: "Professional contribution and service, not certifications.",
    items: [
      "Selected for the BPS Ambassador 2027–2028 term",
      "BPS BCPMP Examination Item Writer — 2026",
      "BPS Psychiatric Pharmacy Standard-Setting Participant — 2026",
      "ASHP Oncology Specialty Field Tester — 2026",
    ],
  },
} as const;

/* -------------------------------------------------------------------------
 * Who we serve
 * ---------------------------------------------------------------------- */

export const whoWeServe = {
  label: "Who we serve",
  headline: "Healthcare practices with operational complexity.",
  intro:
    "Al-Tina supports pharmacy businesses, physician-led clinics, and growing healthcare organizations with practical systems for growth, consistency, and operational control.",
  audiences: [
    "Community pharmacies",
    "Independent pharmacies",
    "Family medicine clinics",
    "Specialty clinics",
    "Physician offices",
    "Healthcare organizations",
  ],
} as const;

/* -------------------------------------------------------------------------
 * Confidentiality
 * ---------------------------------------------------------------------- */

export const confidentiality = {
  label: "Confidentiality",
  headline: "Confidentiality and protection of health information.",
  intro:
    "Privacy and responsible information handling are built into every engagement Al-Tina undertakes. The same governance and risk-reduction awareness applies across healthcare operations, patient-related information, clinical workflows, documentation, and the business systems that support them.",
  /**
   * Frameworks considered during an engagement — NOT credentials, and not a
   * claim of certification or compliance. The qualifier above them is load
   * bearing: keep them together.
   */
  frameworksQualifier:
    "Relevant privacy frameworks are considered according to the client, jurisdiction, and engagement scope.",
  frameworks: [
    "Alberta HIA",
    "Alberta PIPA",
    "British Columbia PIPA",
    "Saskatchewan HIPA",
    "Manitoba PHIA",
    "PIPEDA (where applicable)",
  ],
  pillars: [
    {
      title: "Privacy and regulatory awareness",
      body: "Every engagement is approached with an understanding of applicable privacy legislation and professional obligations.",
    },
    {
      title: "Controlled information handling",
      body: "Records and engagement materials are shared only with those directly involved in the work.",
    },
    {
      title: "Clinical governance and quality systems",
      body: "Recommendations reflect the governance and quality standards expected in regulated healthcare environments.",
    },
  ],
  closingNote:
    "Al-Tina supports the information workflows behind healthcare operations. Specialized legal, privacy, cybersecurity, and technology-implementation work is coordinated with appropriately qualified professionals where required.",
  closingNoteSecondary:
    "Where required, formal confidentiality or data-protection agreements can be established before work begins.",
} as const;

/* -------------------------------------------------------------------------
 * Contact
 * ---------------------------------------------------------------------- */

export const contact = {
  label: "Contact",
  headline:
    "Every healthcare organization operates differently. Start with a direct conversation.",
  body: "Start with a direct conversation about your practice, your current systems, and where operations feel harder than they should.",
  secondaryCta: "Email Al-Tina",
  /** Shown only once a response-time commitment is confirmed; omitted while null. */
  responseNote: null as string | null,
} as const;

/* -------------------------------------------------------------------------
 * Footer legal
 * ---------------------------------------------------------------------- */

export const footerLegal = {
  disclaimer:
    "Al-Tina provides healthcare operations consulting, workflow analysis, documentation organization, SOP development, and audit-readiness support. Services do not constitute legal advice, regulatory representation, cybersecurity certification, or guarantees of billing, audit, revenue, compliance, or clinical outcomes. Regulated clinical activities remain subject to applicable authorization, supervision, and client-organization requirements.",
  links: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

/* -------------------------------------------------------------------------
 * Metadata
 * ---------------------------------------------------------------------- */

export const meta = {
  title: "Al-Tina — Healthcare Operations Consulting | Calgary, Alberta",
  shortTitle: "Al-Tina",
  description:
    "Al-Tina is a founder-led healthcare operations consulting practice in Calgary, Alberta, helping community pharmacies and physician clinics with billing support, clinical documentation, patient communication, and audit readiness.",
  ogTitle: "Al-Tina — Healthcare Operations Consulting",
  ogDescription:
    "Better systems for pharmacies and clinics — founder-led operations consulting in Calgary, Alberta.",
} as const;
