import { IntentKey, KnowledgeEntry } from "../types";

type KnowledgeBase = Partial<Record<IntentKey, KnowledgeEntry>>;

export const knowledgeBase: KnowledgeBase = {
  overview: {
    summary:
      "PlutoxAI is an AI-native compliance command center for pharma manufacturers, unifying SAP, LIMS, TrackWise, QC sheets, and patent workflows into one audit-ready brain.",
    highlights: [
      "Automates APQR, eBMR, and patent compliance to slash manual effort and errors.",
      "Designed for pharma plants to stay perpetually inspection-ready while cutting compliance costs.",
      "Interactive analytics give QA to CXO leaders instant visibility across plants from day one."
    ],
    metrics: [
      "Target go-live: 2-3 weeks per plant versus industry norm of one plant per quarter."
    ],
    source: "website.html (hero + value prop)"
  },
  mission: {
    summary:
      "Eliminate inefficiency and compliance risk in pharma by unifying fragmented quality data and automating repetitive workflows so QA teams focus on decisions, not reconciliation.",
    highlights: [
      "Rooted in pharma 4.0 principles with compliance-first automation.",
      "Pairs domain expertise with AI agents tailored for regulated manufacturing."
    ],
    source: "website.html (Our Mission)"
  },
  founders: {
    summary:
      "Three founders blend product, enterprise engineering, and distribution muscle to sell and scale into regulated pharma ecosystems.",
    highlights: [
      "Nishu Kumar (CEO): 3x founder with 9+ years building SaaS and eCommerce, ex-led iStart for Govt. of Rajasthan; UCLA PGDM and CS undergrad.",
      "Abhishek Soni (CTO): 2x founder, ex-founding engineer at Playment (YC '16, acquired by TELUS Intl) and Celebal; builds high-scale, secure AI infrastructure.",
      "Atharva Kshirsagar (COO): 2x founder with pharma distribution access, drives ops & bizdev; led AI-first internal tools at Lore and cross-industry GTM plays."
    ],
    source: "Gandalf.pdf pages 1-3"
  },
  product: {
    summary:
      "Modular compliance stack: Intelligent APQR today, expanding into eBMR, CPV, and patent automation with conversational analytics baked in.",
    highlights: [
      "APQR module auto-generates regulator-grade reports, orchestrates approvals, and spots anomalies via domain-tuned AI.",
      "eBMR digitizes batch records for real-time oversight and 21 CFR Part 11 alignment.",
      "Patent workflow automation reduces regulatory risk, delays, and manual oversight.",
      "Conversational analytics layer turns structured + unstructured data into on-demand insights."
    ],
    metrics: [
      "APQR man-hours cut by ~80% with workforce needs halved via intelligent workflow.",
      "One-click audit-ready reports with transparent data lineage."
    ],
    source: "website.html (What We Offer + product tiles) and Gandalf.pdf page 5"
  },
  problem: {
    summary:
      "Pharma QA teams burn 2,000+ hours per plant each month stitching SAP, LIMS, TrackWise, and paper trails just to stay compliant.",
    highlights: [
      "Manual approvals cascade across QA hierarchies, wasting scarce expert hours.",
      "Error-prone reports trigger FDA/EMA 483s, warning letters, and even plant shutdown risk.",
      "Executives lack real-time visibility, slowing interventions and driving up compliance costs."
    ],
    source: "Gandalf.pdf page 4-5 problem statement"
  },
  compliance: {
    summary:
      "APQR and eBMR are critical compliance rituals ensuring product quality, audit readiness, and regulatory trust across pharma manufacturing.",
    highlights: [
      "APQR: Annual review of batches, deviations, CAPA, and performance trends to prove control.",
      "eBMR: Electronic batch record capturing materials, equipment, and checks in a 21 CFR Part 11-ready format.",
      "Together they reduce recalls, uphold patient safety, and protect global market access."
    ],
    source: "Gandalf.pdf pages 3-4"
  },
  roadmap: {
    summary:
      "Focus on deepening APQR intelligence through 2025 while launching eBMR and CPV modules with explainable AI insights.",
    highlights: [
      "AI-suggested insights, why/what-if exploration, and smart notifications tied to datasets.",
      "Q2-Q3 2026: Expand eBMR digitization and patent compliance automation for full-suite coverage."
    ],
    source: "Gandalf.pdf page 5 product roadmap"
  },
  market: {
    summary:
      "Pharma 4.0 compliance is a $10.6B slice today, compounding to $81.2B by 2034 as manufacturers modernize data and audit systems.",
    highlights: [
      "TAM: $19.64B Pharma 4.0 market in 2025 growing at 19.2% CAGR.",
      "SOM focus: 54% manufacturing slice worth $10.61B in 2025.",
      "SAM: 600-700 target plants across ~130 pharma companies drives a $262M APQR+eBMR revenue goal over five years."
    ],
    source: "Gandalf.pdf page 6 (precedenceresearch.com)"
  },
  competitors: {
    summary:
      "PlutoxAI encounters both legacy quality suites and newer digital-first compliance platforms when positioning its APQR and eBMR automation stack.",
    highlights: [
      "Legacy incumbents: Veeva QualityOne, MasterControl, and Sparta Systems' TrackWise Digital dominate global QMS deployments but require long implementations and heavy services.",
      "Audit analytics specialists like ValGenesis, Kneat, and TraceLink digital quality modules address parts of the workflow yet lack unified APQR-to-patent coverage.",
      "AI-native entrants (e.g., Aizon, Apprentice) focus on manufacturing intelligence; PlutoxAI differentiates by fusing cross-system data lineage with compliance-ready reporting out of the box."
    ],
    metrics: [
      "Typical legacy rollouts run 9-18 months per plant versus PlutoxAI's 2-3 week target go-live."
    ],
    source: "Internal market landscaping + public product docs (Veeva, MasterControl, TrackWise, ValGenesis)"
  },
  businessModel: {
    summary:
      "Hybrid SaaS plus expert onboarding: upfront setup per plant plus annual subscription and expansion modules.",
    highlights: [
      "Setup covers implementation, data mapping, validation, and training.",
      "Recurring ARR per plant via updates and compliance success support.",
      "Upsell path through eBMR and CPV modules increases wallet share."
    ],
    source: "Gandalf.pdf page 6 business model"
  },
  traction: {
    summary:
      "Early commercial validation with marquee Indian pharma and active pilots across the pipeline.",
    highlights: [
      "Signed two-year engagement with Microlabs; five active APQR pilots running.",
      "Projected $658K revenue if three of five pilots close.",
      "Advisor bench includes leaders from Micro Labs, Orchid Pharma, Strides, and Xelia for distribution leverage."
    ],
    source: "Gandalf.pdf pages 2-3, 6"
  },
  funding: {
    summary:
      "Raising $1M seed to scale engineering, compliance content, and sales for India-first plus selective US/EU expansion.",
    highlights: [
      "2026 target: 10 Indian, 1 US, and 2 EU pharma clients delivering $6M revenue.",
      "Hiring priorities: technical build-out, sales, compliance experts, and content creators."
    ],
    source: "Gandalf.pdf page 6 investment information"
  },
  contact: {
    summary:
      "Let's talk compliance sorcery: email the founders or drop a demo request to see the platform in action.",
    highlights: [
      "Direct line: nishu@plutoxai.com.",
      "HQ: WeWork Prestige Cube, No. 26 Laskar Hosur Rd, Bengaluru 560030.",
      "Demo request CTA available on site (Request a Demo)." 
    ],
    source: "website.html (Reach out + footer)"
  },
  vision: {
    summary:
      "PlutoxAI wants pharma QA teams commanding a single AI-augmented cockpit that keeps every batch, plant, and audit in lockstep.",
    highlights: [
      "Blend of compliance rigour and AI automation to create transparent, insight-rich manufacturing ops.",
      "Goal is a zero-surprise audit future with rapid deployments measured in weeks, not quarters."
    ],
    source: "Synthesized from mission + roadmap"
  }
};

export const videoReferences = {
  demo: {
    title: "Fast Tour: Pharma 4.0 Compliance in Action",
    url: "https://www.youtube.com/embed/6G3h4Gg5n8k",
    description:
      "Reference video on Pharma 4.0 transformations to complement PlutoxAI capability discussions."
  }
};
