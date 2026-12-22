export const BASE_PATH = "/medspa-demo";

export const MEDIA = {
  heroGlow: `${BASE_PATH}/media/hero-glow.jpg`,
  case01: `${BASE_PATH}/media/case-01.jpg`,
  case02: `${BASE_PATH}/media/case-02.jpg`,
  case03: `${BASE_PATH}/media/case-03.jpg`,
  case04: `${BASE_PATH}/media/case-04.jpg`,
  treatFacial: `${BASE_PATH}/media/treat-facial.jpg`,
  treatLaser: `${BASE_PATH}/media/treat-laser.jpg`,
  treatWellness: `${BASE_PATH}/media/treat-wellness.jpg`,
  studioSuite: `${BASE_PATH}/media/studio-suite.jpg`,
  practitioner1: `${BASE_PATH}/media/practitioner-1.jpg`,
  practitioner2: `${BASE_PATH}/media/practitioner-2.jpg`,
  practitioner3: `${BASE_PATH}/media/practitioner-3.jpg`,
} as const;

export interface SkinJourneyCase {
  id: string;
  badge: string;
  title: string;
  summary: string;
  image: string;
  sessions: string;
  timeline: string;
  downtime: string;
  clinicalGoal: string;
  protocolSteps: string[];
  funnelGoalValue: string;
}

export const SKIN_CASES: SkinJourneyCase[] = [
  {
    id: "case-01",
    badge: "Case 01",
    title: "Skin Texture",
    summary: "View the treatment journey, plan and timeframe.",
    image: MEDIA.case01,
    sessions: "3 sessions · q4–6 weeks",
    timeline: "6–12 weeks progressive refinement",
    downtime: "24–48 hr light flush",
    clinicalGoal:
      "Refined pore architecture, softened surface irregularity, and even light bounce without harsh peeling or extended social downtime.",
    protocolSteps: [
      "VISIA 3D texture & pore baseline imaging",
      "Controlled SkinPen collagen induction with peptides",
      "Barrier-first ceramide recovery & LED calm pass",
    ],
    funnelGoalValue: "collagen",
  },
  {
    id: "case-02",
    badge: "Case 02",
    title: "Tone & Clarity",
    summary: "View the treatment journey, plan and timeframe.",
    image: MEDIA.case02,
    sessions: "2–3 sessions · q4 weeks",
    timeline: "4–8 weeks luminous clarity",
    downtime: "Minimal · mild warmth 2–4 hrs",
    clinicalGoal:
      "Quiet sun-induced pigment, diffuse redness, and dullness while preserving natural skin warmth and balanced undertones.",
    protocolSteps: [
      "Cross-polarized UV & melanin depth assessment",
      "Fitzpatrick-safe BroadBand Light (BBL) calibration",
      "Mineral SPF protection & brightening home edit",
    ],
    funnelGoalValue: "radiance",
  },
  {
    id: "case-03",
    badge: "Case 03",
    title: "Facial Balance",
    summary: "View the treatment journey, plan and timeframe.",
    image: MEDIA.case03,
    sessions: "1 initial visit + 14-day check",
    timeline: "7–14 days soft settling",
    downtime: "Zero social downtime",
    clinicalGoal:
      "Harmonise brow, eye, and lower-face proportions with conservative micro-dosing that moves naturally and looks quietly well-rested.",
    protocolSteps: [
      "Dynamic expression & symmetry photography",
      "Tailored micro-unit placement & gentle support",
      "Complimentary 14-day refinement follow-up",
    ],
    funnelGoalValue: "softening",
  },
  {
    id: "case-04",
    badge: "Case 04",
    title: "Hydration & Glow",
    summary: "View the treatment journey, plan and timeframe.",
    image: MEDIA.case04,
    sessions: "Monthly ritual · q4–5 weeks",
    timeline: "Immediate dewy glass-skin finish",
    downtime: "Zero downtime · event-ready",
    clinicalGoal:
      "Replenish transepidermal moisture, calm reactive skin barriers, and restore luminous glass-skin suppleness for everyday ease.",
    protocolSteps: [
      "Gentle vortex hydro-infusion & barrier triage",
      "Sculpting lymphatic massage & botanical masque",
      "Red LED cellular recovery & peptide seal",
    ],
    funnelGoalValue: "barrier",
  },
];

export interface PricingRow {
  id: string;
  name: string;
  category: string;
  unit?: string;
  standardPrice: number;
  vipPrice: number;
}

export const POPULAR_PRICES: PricingRow[] = [
  {
    id: "wrinkle-relaxer",
    name: "Wrinkle Relaxer",
    category: "Injectables",
    unit: "per unit",
    standardPrice: 14,
    vipPrice: 12,
  },
  {
    id: "lip-filler",
    name: "Lip Filler",
    category: "Injectables",
    standardPrice: 650,
    vipPrice: 553,
  },
  {
    id: "cheek-jaw-contour",
    name: "Cheek & Jaw Contour",
    category: "Injectables",
    standardPrice: 750,
    vipPrice: 638,
  },
  {
    id: "tear-trough",
    name: "Tear Trough",
    category: "Injectables",
    standardPrice: 700,
    vipPrice: 595,
  },
  {
    id: "skin-booster",
    name: "Skin Booster",
    category: "Skin & Collagen",
    standardPrice: 450,
    vipPrice: 383,
  },
  {
    id: "masseter-slimming",
    name: "Masseter Slimming",
    category: "Injectables",
    standardPrice: 450,
    vipPrice: 383,
  },
];

export const ABOUT_STATS = [
  { value: 10, suffix: "+", label: "Years of combined practitioner experience" },
  { value: 20, suffix: "", label: "Considered treatment options across five categories" },
  { staticValue: "1:1", label: "Personalised consultations before every plan" },
  { value: 100, suffix: "%", label: "A consultation-first approach at every visit" },
] as const;

export const BRAND = {
  name: "Solene Aesthetics",
  shortName: "SOLENE",
  tagline: "Natural Aesthetics. Effortlessly Refined.",
  subtitle: "Medical Aesthetics & Skin Studio",
  description:
    "Refined medical aesthetics, regenerative skin health, and calm clinical rituals in Scottsdale & Austin, measured artistry, transparent plans, and results that look effortlessly rested.",
  city: "Scottsdale & Austin",
  address: "7140 E. Camelback Rd, Suite 180, Scottsdale, AZ 85251",
  secondaryAddress: "1408 S. Congress Ave, Suite 220, Austin, TX 78704",
  phone: "(480) 555-0192",
  phoneHref: "tel:+14805550192",
  email: "concierge@solene-demo.example",
  hours: "Tue–Sat · 9 AM – 6 PM",
  availability: "Accepting New Guests",
  license: "Fictional Concept Studio · AZ / TX Demo",
  disclosureShort: "Demo Build",
  rating: "4.9",
  reviewCount: 384,
  highlights: [
    "MD-led clinical studio",
    "Natural, balanced dosing",
    "Personalised skin plans",
  ],
} as const;

export const MARQUEE_ITEMS = [
  "Injectables",
  "Skin & Collagen",
  "Laser & Light",
  "Facials",
  "Wellness",
  "Personalised Plans",
] as const;

/* -------------------------------------------------------------------------- */
/*                             MEDSPA TREATMENTS                              */
/* -------------------------------------------------------------------------- */

export interface MedspaTreatment {
  id: string;
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  duration: string;
  startingPrice: number;
  startingPriceLabel: string;
  description: string;
  image: string;
  funnelGoalValue: string;
  highlights: string[];
  guideParagraphs: string[];
  downtime: string;
}

export const MEDSPA_TREATMENTS: MedspaTreatment[] = [
  {
    id: "neuromodulators",
    number: "01",
    category: "Injectables",
    title: "Neuromodulators & Balance",
    shortTitle: "Neuromodulators",
    subtitle: "Micro-dosed expression softening that preserves natural movement.",
    duration: "30 min",
    startingPrice: 380,
    startingPriceLabel: "From $380",
    description:
      "Conservative micro-dosing for forehead lines, brow lift harmony, crow's feet, and masseter tension, mapped to your unique facial dynamics.",
    image: MEDIA.heroGlow,
    funnelGoalValue: "softening",
    downtime: "Zero downtime",
    highlights: [
      "Full dynamic muscle & symmetry mapping",
      "Soft, movement-friendly micro-unit dosing",
      "Complimentary 14-day refinement check",
      "FDA-approved neuromodulator portfolio",
    ],
    guideParagraphs: [
      "Refined injectable care never announces itself. Every Neuromodulators & Balance appointment begins with dynamic expression photography so our MD and Lead NP understand how your brow, lids, and cheeks move naturally at rest and in laughter.",
      "Rather than applying a cookie-cutter unit grid, we use ultra-fine micro-droplet placement calibrated to soften etched tension lines while lifting heavy corners subtly. Most guests describe the result as looking unusually well-rested after a long weekend away.",
      "Peak settling unfolds gradually between days 7 and 14, and every visit includes a complimentary two-week follow-up check to confirm seamless balance. Results typically last 3 to 4 months and can be bundled effortlessly into our VIP Glow Membership.",
    ],
  },
  {
    id: "skin-collagen",
    number: "02",
    category: "Skin & Collagen",
    title: "Skin & Collagen Boosters",
    shortTitle: "Collagen Boosters",
    subtitle: "Biostimulators & microneedling that rebuild lasting firmness from within.",
    duration: "50 min",
    startingPrice: 690,
    startingPriceLabel: "From $690 / session",
    description:
      "Regenerative biostimulatory treatments, PRF under-eye support, and SkinPen microneedling engineered to thicken dermal elasticity over time.",
    image: MEDIA.studioSuite,
    funnelGoalValue: "collagen",
    downtime: "24–48 hr light flush",
    highlights: [
      "Poly-L-lactic acid & calcium biostimulation",
      "Medical-grade SkinPen collagen induction",
      "Optional growth-factor & peptide infusion",
      "Progressive 12-week luminosity curve",
    ],
    guideParagraphs: [
      "True radiance comes from resilient collagen architecture, not surface volume alone. Our Skin & Collagen Boosters gently stimulate your body's native fibroblast network to restore bounce, refine pores, and soften fine crepey texture around the midface, neck, and décolleté.",
      "Depending on your VISIA 3D skin profile, we pair controlled SkinPen microneedling with topical peptide cocktails or gradual biostimulatory micro-threads and fillers. Numbed comfortably with medical-grade cream, the ritual feels calm and restorative.",
      "Most guests commit to a serene series of two to three sessions spaced six weeks apart, watching tone and elasticity deepen month after month with minimal social downtime.",
    ],
  },
  {
    id: "laser-light",
    number: "03",
    category: "Laser & Light",
    title: "Laser & Light Therapy",
    shortTitle: "Laser & Light",
    subtitle: "BroadBand Light (BBL) & fractional resurfacing for glass-like clarity.",
    duration: "45 min",
    startingPrice: 540,
    startingPriceLabel: "From $540 / session",
    description:
      "Targeted optical energy clears sun pigment, redness, broken capillaries, and uneven tone while activating youthful gene expression in skin cells.",
    image: MEDIA.treatLaser,
    funnelGoalValue: "radiance",
    downtime: "Minimal · 1–3 days mild warmth",
    highlights: [
      "BroadBand Light (BBL) pigment & redness clearing",
      "Gentle non-ablative glow resurfacing",
      "Cool sapphire contact skin protection",
      "Tailored Fitzpatrick-safe energy settings",
    ],
    guideParagraphs: [
      "Arizona and Texas sunlight takes a quiet toll on even the most disciplined SPF routine. Our Laser & Light Therapy suite uses calibrated wavelengths of BroadBand Light and gentle fractional energy to shatter sun spots, calm diffuse redness, and brighten dull undertones.",
      "Every laser session starts with a baseline moisture and melanin scan so energy pulses match your exact skin tone safely. Integrated sapphire cooling keeps each glide remarkably comfortable without harsh heat spikes.",
      "Over the week following treatment, stubborn pigment rises subtly like fine coffee grounds and brushes away cleanly, revealing luminous, even-toned skin ready for tinted mineral SPF alone.",
    ],
  },
  {
    id: "clinical-facials",
    number: "04",
    category: "Facials",
    title: "Signature Clinical Facials",
    shortTitle: "Clinical Facials",
    subtitle: "Bespoke hydro-infusion, enzymatic polish & LED recovery rituals.",
    duration: "60 min",
    startingPrice: 245,
    startingPriceLabel: "From $245",
    description:
      "Multi-step clinical facials combining gentle vortex extraction, barrier-rich clay & botanical masks, lymphatic sculpting, and red-light cellular recovery.",
    image: MEDIA.treatFacial,
    funnelGoalValue: "barrier",
    downtime: "Zero downtime · Event-ready glow",
    highlights: [
      "Hydra-dermabrasion & gentle ultrasonic extraction",
      "Custom clay, ceramide & antioxidant masque",
      "Sculpting lymphatic facial & neck massage",
      "Medical red & near-infrared LED finish",
    ],
    guideParagraphs: [
      "Forget generic one-size-fits-all spa facials. Every Solene Signature Clinical Facial is formulated chairside immediately after inspecting your hydration barrier, congestion zones, and seasonal sensitivity.",
      "We pair gentle vortex exfoliation and pain-free extractions with calming terracotta mineral masks, cool cryo-globe lymphatic sculpting, and 15 minutes beneath therapeutic red LED light to quiet inflammation and flood the dermis with peptides.",
      "Guests leave with immediately dewy, glass-smooth luminosity, making this our most-booked pre-event ritual and the anchor monthly treatment inside our VIP Glow Membership.",
    ],
  },
  {
    id: "cellular-wellness",
    number: "05",
    category: "Wellness",
    title: "Cellular Wellness Rituals",
    shortTitle: "Wellness Rituals",
    subtitle: "Warm basalt therapy, lymphatic reset & skin-longevity infusions.",
    duration: "75 min",
    startingPrice: 295,
    startingPriceLabel: "From $295",
    description:
      "Restore the mind-skin axis with warm basalt stone tension release, guided red-light photobiomodulation, and targeted cellular antioxidant IV/booster care.",
    image: MEDIA.treatWellness,
    funnelGoalValue: "barrier",
    downtime: "Zero downtime",
    highlights: [
      "Warm basalt stone & parasympathetic release",
      "Full-body red & near-infrared light bed option",
      "NAD+ / glutathione skin-glow wellness guidance",
      "Quiet sunlit recovery sanctuary & herbal tea",
    ],
    guideParagraphs: [
      "Chronic stress and disrupted sleep register directly on your skin barrier, driving cortisol flushing, dullness, and slower cellular repair. Our Cellular Wellness Rituals bridge calm tactile bodywork with evidence-backed longevity medicine.",
      "Begin in our acoustic-quiet sanctuary with warm basalt stone placement along the spine and shoulders to downshift the nervous system, followed by gentle lymphatic drainage and targeted antioxidant hydration protocols.",
      "Whether booked solo as a monthly nervous-system reset or layered right before a bridal or travel season, guests exit deeply grounded with visibly calmer, brighter skin.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                   INTERACTIVE GLOW MATCHER & VIP PLANNER                   */
/* -------------------------------------------------------------------------- */

export interface ProtocolGoal {
  id: "radiance" | "collagen" | "softening" | "barrier";
  label: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  sessionCost: number;
  recommendedCadence: string;
  sessionsPerYear: number;
  vipMonthlyUsd: number;
  timeline: string;
  image: string;
  beforeLabel: string;
  afterLabel: string;
  beforeFilter: string;
  afterFilter: string;
  outcomeNotes: string;
  protocolSteps: string[];
  funnelGoalValue: string;
}

export const PROTOCOL_GOALS: ProtocolGoal[] = [
  {
    id: "radiance",
    label: "Radiance & Pigment",
    shortLabel: "Radiance",
    title: "Luminous Even-Tone Protocol",
    subtitle: "BBL light clearing + custom vitamin C hydro-infusion for sun damage & dullness.",
    sessionCost: 540,
    recommendedCadence: "3 sessions · q4 wks + seasonal glow",
    sessionsPerYear: 4,
    vipMonthlyUsd: 149,
    timeline: "2–8 weeks",
    image: MEDIA.heroGlow,
    beforeLabel: "Uneven Tone & Sun Dullness",
    afterLabel: "Luminous Balanced Clarity",
    beforeFilter: "sepia(0.28) saturate(0.82) brightness(0.9) contrast(0.94)",
    afterFilter: "brightness(1.07) contrast(1.06) saturate(1.08)",
    outcomeNotes:
      "Illustrative skin grading preview showing targeted sun-spot softening, redness calm, and dewy surface light reflection.",
    protocolSteps: [
      "VISIA 3D melanin & UV baseline scan",
      "BroadBand Light (BBL) pigment calibration",
      "Post-light peptide & mineral SPF seal",
    ],
    funnelGoalValue: "radiance",
  },
  {
    id: "collagen",
    label: "Collagen & Lift",
    shortLabel: "Collagen",
    title: "Dermal Bounce & Firming Plan",
    subtitle: "Biostimulatory micro-infusion + SkinPen induction for lasting elasticity.",
    sessionCost: 690,
    recommendedCadence: "3 sessions · q6 wks + annual boost",
    sessionsPerYear: 3,
    vipMonthlyUsd: 169,
    timeline: "6–16 weeks",
    image: MEDIA.treatLaser,
    beforeLabel: "Softened Elasticity & Fine Lines",
    afterLabel: "Lifted Firm Dermal Glow",
    beforeFilter: "contrast(0.91) brightness(0.91) saturate(0.85) sepia(0.16)",
    afterFilter: "brightness(1.06) contrast(1.08) saturate(1.04)",
    outcomeNotes:
      "Illustrative visualization. Collagen remodeling deepens gradually between weeks 4 and 12 without adding artificial puffiness.",
    protocolSteps: [
      "Dermal density & contour photography",
      "Biostimulator or SkinPen micro-channeling",
      "Growth-factor serum & LED recovery pass",
    ],
    funnelGoalValue: "collagen",
  },
  {
    id: "softening",
    label: "Subtle Softening",
    shortLabel: "Softening",
    title: "Refreshed Expression Balance",
    subtitle: "Micro-dosed neuromodulators mapped for natural, unhurried movement.",
    sessionCost: 420,
    recommendedCadence: "Quarterly · every 3–4 months",
    sessionsPerYear: 4,
    vipMonthlyUsd: 119,
    timeline: "7–14 days",
    image: MEDIA.practitioner3,
    beforeLabel: "Static Tension & Fatigue Lines",
    afterLabel: "Rested Natural Balance",
    beforeFilter: "contrast(0.94) brightness(0.9) saturate(0.86) sepia(0.2)",
    afterFilter: "brightness(1.07) contrast(1.05) saturate(1.05)",
    outcomeNotes:
      "Illustrative preview reflecting conservative micro-unit placement, expression stays warm, authentic, and never frozen.",
    protocolSteps: [
      "Dynamic brow & symmetry muscle study",
      "Micro-unit placement with ultra-fine needle",
      "Complimentary 14-day balance check",
    ],
    funnelGoalValue: "softening",
  },
  {
    id: "barrier",
    label: "Barrier Reset",
    shortLabel: "Barrier",
    title: "Calm Hydration & Stone Ritual",
    subtitle: "Clinical hydro-facial, lipid-rich clay masque & warm basalt tension release.",
    sessionCost: 295,
    recommendedCadence: "Monthly · every 4–5 weeks",
    sessionsPerYear: 12,
    vipMonthlyUsd: 189,
    timeline: "Instant glow",
    image: MEDIA.treatFacial,
    beforeLabel: "Dehydrated & Sensitized Barrier",
    afterLabel: "Supple Calm Glass Skin",
    beforeFilter: "saturate(0.76) brightness(0.9) contrast(0.92) sepia(0.22)",
    afterFilter: "brightness(1.06) contrast(1.05) saturate(1.07)",
    outcomeNotes:
      "Illustrative skin barrier preview showing immediate redness calming, plump hydration, and silky texture recovery.",
    protocolSteps: [
      "Gentle vortex cleanse & barrier triage",
      "Mineral clay masque & cool lymphatic glide",
      "Red LED calm therapy & ceramide lock",
    ],
    funnelGoalValue: "barrier",
  },
];

export interface MedspaPlanEstimate {
  singleSessionCost: number;
  annualPayPerVisit: number;
  vipMonthlyUsd: number;
  annualVipCost: number;
  annualMemberSavings: number;
  memberPerksIncluded: number;
  effectiveMonthlySavings: number;
  savingsPct: number;
}

export function estimateMedspaPlan(
  goal: ProtocolGoal,
  isVipMember: boolean,
  annualCadenceMonths: number = 12
): MedspaPlanEstimate {
  const cadenceFactor = Math.max(3, Math.min(12, annualCadenceMonths)) / 12;
  const sessionsScaled = Math.max(
    1,
    Math.round(goal.sessionsPerYear * cadenceFactor)
  );
  const annualPayPerVisit = sessionsScaled * goal.sessionCost;
  const fullVipAnnual = Math.round(goal.vipMonthlyUsd * 12 * cadenceFactor);
  // Ensure VIP savings are meaningful and realistic across all 4 protocols
  const annualVipCost = Math.min(
    fullVipAnnual,
    Math.round(annualPayPerVisit * 0.84)
  );
  const annualMemberSavings = isVipMember
    ? Math.max(0, annualPayPerVisit - annualVipCost)
    : 0;
  const effectiveMonthlySavings = isVipMember
    ? Math.round(annualMemberSavings / Math.max(3, annualCadenceMonths))
    : 0;
  const savingsPct =
    isVipMember && annualPayPerVisit > 0
      ? Math.round((annualMemberSavings / annualPayPerVisit) * 100)
      : 0;

  return {
    singleSessionCost: goal.sessionCost,
    annualPayPerVisit,
    vipMonthlyUsd: Math.round(
      annualVipCost / Math.max(3, annualCadenceMonths)
    ),
    annualVipCost,
    annualMemberSavings,
    memberPerksIncluded: isVipMember ? 15 : 0,
    effectiveMonthlySavings,
    savingsPct,
  };
}

/* -------------------------------------------------------------------------- */
/*                                RITUAL STEPS                                */
/* -------------------------------------------------------------------------- */

export interface RitualStep {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  duration: string;
  comfortHighlight: string;
  description: string;
  details: string[];
  image: string;
}

export const RITUAL_STEPS: RitualStep[] = [
  {
    id: "visia-mapping",
    number: "01",
    title: "VISIA 3D Skin Mapping",
    shortLabel: "Digital Baseline",
    duration: "15 min",
    comfortHighlight: "Zero guesswork · UV & pore clarity",
    description:
      "Your visit opens in a quiet sunlit suite with multi-spectral 3D imaging that captures pigment depth, collagen density, and barrier hydration below the surface.",
    details: [
      "Warm herbal tea check-in with zero waiting room rush",
      "Cross-polarized UV, texture & vascular mapping",
      "Clear visual baseline saved for progress tracking",
    ],
    image: MEDIA.studioSuite,
  },
  {
    id: "practitioner-consult",
    number: "02",
    title: "1:1 Practitioner Consult",
    shortLabel: "Bespoke Strategy",
    duration: "20 min",
    comfortHighlight: "Honest pacing · written transparent pricing",
    description:
      "Sit unhurriedly with your MD, NP, or Lead Specialist to discuss your timeline, comfort preferences, and realistic outcomes, never aggressive upsells.",
    details: [
      "Event timeline & downtime calendar alignment",
      "Side-by-side single visit vs. VIP Membership math",
      "Written treatment roadmap emailed same day",
    ],
    image: MEDIA.heroGlow,
  },
  {
    id: "measured-treatment",
    number: "03",
    title: "Measured Treatment",
    shortLabel: "Calm Execution",
    duration: "35–60 min",
    comfortHighlight: "Medical numbing · sapphire cooling",
    description:
      "Every treatment blends clinical precision with quiet sensory comfort: heated linen beds, topical desensitizing prep, and calm measured dosing.",
    details: [
      "Conservative, natural-first injectable dosing",
      "Cool sapphire laser & LED calm recovery",
      "Sterile, physician-directed safety protocols",
    ],
    image: MEDIA.treatLaser,
  },
  {
    id: "home-protocol",
    number: "04",
    title: "Curated Home Protocol",
    shortLabel: "Lasting Glow",
    duration: "Ongoing",
    comfortHighlight: "Direct SMS check-in · refill reminders",
    description:
      "Leave with a simplified morning-and-evening barrier edit plus automated concierge SMS check-ins on days 2 and 14 so you always feel supported.",
    details: [
      "Three-step simplified AM/PM clinical edit",
      "Automated day-2 comfort & aftercare SMS",
      "Seasonal adjustments with your provider",
    ],
    image: MEDIA.treatFacial,
  },
];

/* -------------------------------------------------------------------------- */
/*                       PRACTITIONERS, STATS & REVIEWS                       */
/* -------------------------------------------------------------------------- */

export interface Practitioner {
  id: string;
  name: string;
  credentials: string;
  role: string;
  location: string;
  bio: string;
  education: string;
  specialties: string[];
  image: string;
}

export const PRACTITIONERS: Practitioner[] = [
  {
    id: "dr-claire-bennett",
    name: "Dr. Claire Bennett",
    credentials: "MD, FAAD",
    role: "Medical Director & Founder",
    location: "Scottsdale & Austin",
    bio: "Board-certified dermatologist dedicated to understated facial balancing, regenerative biostimulators, and sun-damaged skin longevity that ages gracefully.",
    education: "Stanford Dermatology · Fellowship Cosmetic Derm",
    specialties: ["Facial Balancing", "Biostimulators", "Laser Architecture"],
    image: MEDIA.practitioner1,
  },
  {
    id: "maya-laurent-np",
    name: "Maya Laurent",
    credentials: "MSN, FNP-C",
    role: "Lead Aesthetic Nurse Practitioner",
    location: "Scottsdale",
    bio: "Renowned for soft, movement-preserving micro-dosing and gentle technique, helping first-time guests feel genuinely heard, relaxed, and never overdone.",
    education: "Johns Hopkins Nursing · 11 Yrs Aesthetics",
    specialties: ["Micro-Neuromodulators", "Lip Harmony", "PRF Under-Eye"],
    image: MEDIA.practitioner2,
  },
  {
    id: "elena-chen-le",
    name: "Elena Chen",
    credentials: "LE, CLT",
    role: "Senior Laser & Skin Specialist",
    location: "Austin",
    bio: "Pairs Fitzpatrick-safe BBL light protocols with barrier-first clinical facials and lymphatic recovery rituals to unlock lasting glass-skin clarity.",
    education: "Certified Laser Technician · Clinical Esthetics",
    specialties: ["BBL Light Therapy", "Barrier Recovery", "VISIA 3D Mapping"],
    image: MEDIA.practitioner3,
  },
];

export const STUDIO_STATS = [
  { value: "4.9★", label: "384+ verified guest reviews" },
  { value: "31 sec", label: "Avg. IG / web SMS concierge reply" },
  { value: "100%", label: "MD-supervised natural dosing" },
  { value: "14-day", label: "Complimentary balance check" },
] as const;

export interface GuestReview {
  id: string;
  name: string;
  treatment: string;
  date: string;
  rating: number;
  quote: string;
  avatar?: string;
  initials: string;
  accentTone: "peach" | "evergreen" | "stone";
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    name: "Natalie Sorensen",
    treatment: "BBL Laser & Signature Facial",
    date: "Verified Guest · 2 weeks ago",
    rating: 5,
    quote:
      "Solene feels like an exhale from the second you step inside. Elena walked through my VISIA scan gently, skipped anything I didn't need, and after two BBL sessions I stopped wearing foundation completely.",
    avatar: MEDIA.practitioner3,
    initials: "NS",
    accentTone: "peach",
  },
  {
    id: "rev-2",
    name: "Lauren Takahashi",
    treatment: "Neuromodulators & Balance",
    date: "Verified Guest · Last month",
    rating: 5,
    quote:
      "I was nervous about looking frozen before my wedding. Maya used the tiniest micro-doses and texted me on day 14 to check in, everyone just asked if I had taken an extra week of vacation.",
    initials: "LT",
    accentTone: "evergreen",
  },
  {
    id: "rev-3",
    name: "Priya Deshmukh",
    treatment: "Collagen Biostimulator Plan",
    date: "Verified Guest · 3 weeks ago",
    rating: 5,
    quote:
      "No awkward pushy sales menu, just a crisp written plan comparing single visits versus the VIP Glow Membership. My skin feels firmer and genuinely radiant six weeks after session one.",
    initials: "PD",
    accentTone: "stone",
  },
  {
    id: "rev-4",
    name: "Camille Brooks",
    treatment: "Cellular Wellness & Barrier Reset",
    date: "Verified Guest · 2 months ago",
    rating: 5,
    quote:
      "The warm basalt ritual paired with red LED light calmed my stressed barrier overnight. Texting their concierge to move a Thursday slot took ten seconds flat.",
    initials: "CB",
    accentTone: "evergreen",
  },
];

/* -------------------------------------------------------------------------- */
/*                                    FAQS                                    */
/* -------------------------------------------------------------------------- */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-natural",
    question: "Will my injectable results look subtle and natural?",
    answer:
      "Yes, natural, rested balance is our core signature. Every dosing map starts conservatively during your dynamic muscle study, and we invite every guest back for a complimentary 14-day check so refinements remain effortless and undetectable.",
  },
  {
    id: "faq-prep",
    question: "How should I prepare before a BBL laser or facial appointment?",
    answer:
      "Pause active retinoids, glycolic/salicylic exfoliants, and direct self-tanner for 5–7 days prior to laser or microneedling treatments. Stay hydrated, avoid heavy alcohol the evening before, and wear broad-spectrum mineral SPF when arriving. You'll receive a calm SMS prep card 48 hours beforehand.",
  },
  {
    id: "faq-downtime",
    question: "How much downtime should I expect after treatments?",
    answer:
      "Signature Clinical Facials, Cellular Wellness Rituals, and Neuromodulators carry zero social downtime. BBL Laser & Light Therapy produces mild warmth for a few hours and subtle darkening of sun pigment for 3–5 days, while Collagen Microneedling has a gentle 24–48 hour rosy flush.",
  },
  {
    id: "faq-vip",
    question: "How does the VIP Glow Membership work?",
    answer:
      "VIP Members invest a predictable monthly credit that banks directly toward treatments, unlocking 15–18% preferred pricing on neuromodulators, BBL sessions, clinical facials, and medical skincare, plus priority Thursday/Saturday consult blocks and complimentary annual VISIA 3D tracking.",
  },
  {
    id: "faq-first-visit",
    question: "What happens if I am brand new to medical aesthetics?",
    answer:
      "Start with a relaxed 1:1 Skin Consult & VISIA 3D Mapping session. There is zero obligation to treat the same day, many first-time guests leave with a tailored 3-to-12-month roadmap, clear pricing, and time to reflect before booking session one.",
  },
  {
    id: "faq-demo",
    question: "Is Solene Aesthetics a real medspa or a concept demo?",
    answer:
      "Solene Aesthetics is a fictional concept demo showcasing how a modern medical aesthetics studio pairs serene editorial design with an interactive Glow Protocol Matcher, 1:1 Consultation Qualifier Funnel, and automated MedSpa CRM pipeline. No real bookings, SMS messages, or deposits are processed.",
  },
];

/* -------------------------------------------------------------------------- */
/*                  1:1 CONSULT QUALIFIER FUNNEL & SCORING                    */
/* -------------------------------------------------------------------------- */

export interface FunnelOption {
  value: string;
  label: string;
  sublabel: string;
  baseValue: number;
}

export const FUNNEL_GOAL_OPTIONS: FunnelOption[] = [
  {
    value: "radiance",
    label: "Radiance & Pigment Clearing",
    sublabel: "BBL light therapy for sun spots & tone",
    baseValue: 1620,
  },
  {
    value: "collagen",
    label: "Collagen & Firmness Lift",
    sublabel: "Biostimulators & SkinPen renewal series",
    baseValue: 2070,
  },
  {
    value: "softening",
    label: "Subtle Softening & Balance",
    sublabel: "Natural micro-dosed neuromodulators",
    baseValue: 1450,
  },
  {
    value: "barrier",
    label: "Barrier Reset & Clinical Facial",
    sublabel: "Hydro-infusion, LED & calm wellness ritual",
    baseValue: 1080,
  },
  {
    value: "vip-transformation",
    label: "Full VIP Annual Glow Plan",
    sublabel: "Combined laser, facials & quarterly balance",
    baseValue: 3200,
  },
];

export const FUNNEL_EXPERIENCE_OPTIONS = [
  {
    value: "first-time",
    label: "First time exploring aesthetics",
    sublabel: "Looking for gentle guidance & honest pacing",
  },
  {
    value: "occasional",
    label: "Occasional facials or peels",
    sublabel: "Ready to upgrade to clinical skin planning",
  },
  {
    value: "experienced",
    label: "Experienced with injectables / laser",
    sublabel: "Seeking natural artistry & a new home studio",
  },
] as const;

export interface PlanOption {
  value: string;
  label: string;
  sublabel: string;
  vipDiscountPct: number;
  monthlyEst: number;
}

export const FUNNEL_PLAN_OPTIONS: PlanOption[] = [
  {
    value: "vip-glow",
    label: "VIP Glow Membership",
    sublabel: "Banked credits · Save ~16% annually + priority slots",
    vipDiscountPct: 16,
    monthlyEst: 159,
  },
  {
    value: "package-series",
    label: "3-Session Curated Series",
    sublabel: "Bundled protocol savings · 0% flexible split",
    vipDiscountPct: 12,
    monthlyEst: 215,
  },
  {
    value: "single-visit",
    label: "Start with One Signature Visit",
    sublabel: "Zero commitment · Pay per appointment",
    vipDiscountPct: 0,
    monthlyEst: 0,
  },
];

export const FUNNEL_TIMELINE_OPTIONS = [
  {
    value: "this-week",
    label: "This Week / Next 7 Days",
    sublabel: "Priority studio consult block",
  },
  {
    value: "two-weeks",
    label: "Within 2–3 Weeks",
    sublabel: "Flexible morning or early afternoon",
  },
  {
    value: "event-prep",
    label: "Upcoming Wedding / Event",
    sublabel: "6–12 week custom glow countdown",
  },
] as const;

export const CONSULT_SLOTS = [
  {
    id: "thu-1100",
    day: "Thu",
    date: "This Thu",
    time: "11:00 AM",
    provider: "Dr. Claire Bennett",
  },
  {
    id: "thu-1500",
    day: "Thu",
    date: "This Thu",
    time: "3:00 PM",
    provider: "Maya Laurent, NP",
  },
  {
    id: "fri-1015",
    day: "Fri",
    date: "This Fri",
    time: "10:15 AM",
    provider: "Elena Chen, CLT",
  },
  {
    id: "sat-1130",
    day: "Sat",
    date: "This Sat",
    time: "11:30 AM",
    provider: "Maya Laurent, NP",
  },
] as const;

export interface MedspaLeadScoreInput {
  goal: string;
  experience: string;
  planPreference: string;
  timeline: string;
}

export interface MedspaLeadScoreResult {
  score: number;
  tier: "VIP Fit" | "High-Intent" | "Discovery";
  estimatedLtvUsd: number;
  estimatedVipSavings: number;
  estimatedFirstVisitUsd: number;
  vipMonthlyUsd: number;
  summaryNote: string;
  recommendedConsultDuration: string;
  goalLabel: string;
  planLabel: string;
}

export function scoreMedspaLead(
  input: MedspaLeadScoreInput
): MedspaLeadScoreResult {
  const goal =
    FUNNEL_GOAL_OPTIONS.find((g) => g.value === input.goal) ??
    FUNNEL_GOAL_OPTIONS[0];
  const plan =
    FUNNEL_PLAN_OPTIONS.find((p) => p.value === input.planPreference) ??
    FUNNEL_PLAN_OPTIONS[0];

  let score = 62;
  if (goal.value === "vip-transformation") score += 20;
  else if (goal.value === "collagen" || goal.value === "radiance") score += 15;
  else score += 9;

  if (plan.value === "vip-glow") score += 14;
  else if (plan.value === "package-series") score += 9;

  if (input.timeline === "this-week") score += 10;
  else if (input.timeline === "event-prep") score += 12;
  else score += 6;

  if (input.experience === "experienced") score += 5;

  score = Math.min(99, score);

  const tier: MedspaLeadScoreResult["tier"] =
    score >= 86 ? "VIP Fit" : score >= 75 ? "High-Intent" : "Discovery";

  const estimatedLtvUsd = goal.baseValue;
  const estimatedVipSavings = Math.round(
    (estimatedLtvUsd * plan.vipDiscountPct) / 100
  );
  const netPlanTotal = Math.max(0, estimatedLtvUsd - estimatedVipSavings);
  const vipMonthlyUsd =
    plan.monthlyEst > 0 ? plan.monthlyEst : Math.round(netPlanTotal / 12);
  const estimatedFirstVisitUsd =
    goal.value === "barrier"
      ? 245
      : goal.value === "softening"
        ? 380
        : goal.value === "radiance"
          ? 540
          : 690;

  const recommendedConsultDuration =
    goal.value === "vip-transformation" || goal.value === "collagen"
      ? "45 min VISIA 3D + MD Consult"
      : "35 min VISIA 3D + Skin Consult";

  const summaryNote =
    plan.value === "vip-glow"
      ? "Strong VIP Glow Membership candidate — auto-queue VISIA 3D baseline & concierge SMS."
      : input.timeline === "event-prep"
        ? "Event countdown guest — route to Senior Laser Specialist for custom pacing calendar."
        : input.experience === "first-time"
          ? "First-time aesthetics guest — pair with calm prep guide & zero-pressure consult framing."
          : "Qualified skincare inquiry — trigger instant slot hold & pre-care SMS sequence.";

  return {
    score,
    tier,
    estimatedLtvUsd,
    estimatedVipSavings,
    estimatedFirstVisitUsd,
    vipMonthlyUsd,
    summaryNote,
    recommendedConsultDuration,
    goalLabel: goal.label,
    planLabel: plan.label,
  };
}

export function buildSmsPreview(
  firstName: string,
  score: MedspaLeadScoreResult,
  slotLabel?: string
): string {
  const safeName = firstName.trim() || "there";
  if (slotLabel) {
    return `Hi ${safeName}! Solene Aesthetics held ${slotLabel} for your ${score.goalLabel} consult + VISIA 3D scan. With ${score.planLabel}, est. annual savings are $${score.estimatedVipSavings.toLocaleString()}. Reply YES to confirm & receive your calm prep guide.`;
  }
  return `Hi ${safeName}! Thank you for reaching out to Solene Aesthetics. We curated your ${score.goalLabel} plan preview (${score.planLabel}). Would Thursday at 11:00 AM or Friday at 10:15 AM feel best for your 1:1 consult?`;
}

export function buildWebhookPayload(params: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  goal: string;
  experience: string;
  planPreference: string;
  timeline: string;
  slotLabel?: string;
  score: MedspaLeadScoreResult;
}): Record<string, unknown> {
  return {
    event: "guest.consult_qualified",
    source: "solene_medspa_web_funnel",
    timestamp: new Date().toISOString(),
    guest: {
      name: `${params.firstName} ${params.lastName}`.trim(),
      email: params.email,
      phone: params.phone,
    },
    routing: {
      pipeline: "Scottsdale & Austin VIP Glow",
      stage: params.slotLabel ? "consult-booked" : "consult-scored",
      assigned_concierge: "Solene Guest Concierge",
      fit_tier: params.score.tier,
      lead_score: params.score.score,
    },
    skin_intent: {
      primary_goal: params.goal,
      goal_label: params.score.goalLabel,
      experience_level: params.experience,
      plan_preference: params.planPreference,
      timeline: params.timeline,
      held_consult_slot: params.slotLabel ?? null,
    },
    value_usd: {
      estimated_ltv: params.score.estimatedLtvUsd,
      estimated_vip_savings: params.score.estimatedVipSavings,
      first_visit_est: params.score.estimatedFirstVisitUsd,
      vip_monthly_usd: params.score.vipMonthlyUsd,
    },
    automations_triggered: [
      "ghl.contact_upsert",
      "ai.skin_fit_scored",
      "slack.concierge_vip_alert",
      "sms.precare_guide_dispatched",
    ],
  };
}

/* -------------------------------------------------------------------------- */
/*                      MEDSPA CRM DASHBOARD SEED                         */
/* -------------------------------------------------------------------------- */

export type CrmStageId =
  | "ig-lead"
  | "consult-scored"
  | "consult-booked"
  | "vip-member";

export interface CrmStage {
  id: CrmStageId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CRM_STAGES: CrmStage[] = [
  {
    id: "ig-lead",
    label: "IG / Web Lead",
    shortLabel: "New",
    description: "Instagram DM, reel ad, or web quiz captured",
  },
  {
    id: "consult-scored",
    label: "Consult Scored",
    shortLabel: "Scored",
    description: "AI skin fit scored · VIP plan preview ready",
  },
  {
    id: "consult-booked",
    label: "Consult Booked",
    shortLabel: "Booked",
    description: "1:1 consult & VISIA 3D scan held on calendar",
  },
  {
    id: "vip-member",
    label: "VIP Member",
    shortLabel: "VIP",
    description: "Active monthly Glow Membership & recurring care",
  },
];

export interface CrmMessage {
  id: string;
  sender: "guest" | "studio" | "ai";
  text: string;
  time: string;
}

export interface CrmLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  treatmentInterest: string;
  planLabel: string;
  lifetimeValue: number;
  estSavings: number;
  score: number;
  stage: CrmStageId;
  source: string;
  createdAt: string;
  consultSlot?: string;
  isLiveSubmission?: boolean;
  messages: CrmMessage[];
}

export const CRM_INITIAL_LEADS: CrmLead[] = [
  {
    id: "spa-lead-1",
    name: "Aria Kensington",
    phone: "(480) 555-0148",
    email: "aria.k@example.com",
    treatmentInterest: "Collagen Biostimulator Series",
    planLabel: "VIP Glow Membership",
    lifetimeValue: 4400,
    estSavings: 704,
    score: 96,
    stage: "vip-member",
    source: "Glow Matcher",
    createdAt: "18m ago",
    consultSlot: "VIP Active · Session 2 of 3",
    messages: [
      {
        id: "sm1",
        sender: "studio",
        text: "Hi Aria! Dr. Bennett reviewed your 6-week VISIA progress scan. Collagen density is already trending up beautifully. Ready to hold session 2?",
        time: "10:42 AM",
      },
      {
        id: "sm2",
        sender: "guest",
        text: "Yes please! My skin feels so much firmer. Can we do next Thursday morning?",
        time: "10:48 AM",
      },
      {
        id: "sm3",
        sender: "ai",
        text: "Held Thursday at 11:00 AM with Dr. Bennett! Your VIP credit covers this session automatically, pre-care notes are on the way.",
        time: "10:48 AM",
      },
    ],
  },
  {
    id: "spa-lead-2",
    name: "Mila Navarro",
    phone: "(512) 555-0162",
    email: "mila.n@example.com",
    treatmentInterest: "BBL Laser + HydraFacial",
    planLabel: "3-Session Curated Series",
    lifetimeValue: 3150,
    estSavings: 378,
    score: 92,
    stage: "consult-booked",
    source: "Instagram Ad",
    createdAt: "41m ago",
    consultSlot: "Thu 11:00 AM · Elena Chen",
    messages: [
      {
        id: "sm1",
        sender: "guest",
        text: "Saw your BBL reel, trying to clear sun spots on my cheeks before a summer trip to Italy.",
        time: "9:55 AM",
      },
      {
        id: "sm2",
        sender: "ai",
        text: "Exciting trip! We held Thu 11:00 AM with Elena for your VISIA 3D baseline & BBL pacing plan. Pause retinoids 5 days prior for best comfort.",
        time: "9:56 AM",
      },
    ],
  },
  {
    id: "spa-lead-3",
    name: "Claire Sato",
    phone: "(480) 555-0183",
    email: "claire.s@example.com",
    treatmentInterest: "VIP Glow Membership",
    planLabel: "VIP Glow Membership",
    lifetimeValue: 3800,
    estSavings: 608,
    score: 94,
    stage: "vip-member",
    source: "Friend Referral",
    createdAt: "1h ago",
    consultSlot: "Monthly Ritual · Active",
    messages: [
      {
        id: "sm1",
        sender: "studio",
        text: "Welcome to Solene VIP, Claire! Your monthly HydraFacial + LED recovery credit is live along with 16% preferred injectable pricing.",
        time: "9:20 AM",
      },
    ],
  },
  {
    id: "spa-lead-4",
    name: "Savannah Cho",
    phone: "(480) 555-0177",
    email: "savannah.c@example.com",
    treatmentInterest: "Neuromodulators & Balance",
    planLabel: "Single Signature Visit",
    lifetimeValue: 1850,
    estSavings: 0,
    score: 85,
    stage: "consult-booked",
    source: "Website Funnel",
    createdAt: "2h ago",
    consultSlot: "Fri 10:15 AM · Maya Laurent",
    messages: [
      {
        id: "sm1",
        sender: "ai",
        text: "Hi Savannah! Maya reserved Fri 10:15 AM for your first-time natural balance consult. Zero pressure to treat same day.",
        time: "8:45 AM",
      },
      {
        id: "sm2",
        sender: "guest",
        text: "Love that, I just want to look rested, not frozen!",
        time: "8:51 AM",
      },
    ],
  },
  {
    id: "spa-lead-5",
    name: "Brooke Alverez",
    phone: "(512) 555-0134",
    email: "brooke.a@example.com",
    treatmentInterest: "BBL Laser Pigment Clearing",
    planLabel: "3-Session Curated Series",
    lifetimeValue: 2900,
    estSavings: 348,
    score: 88,
    stage: "consult-scored",
    source: "Instagram DM",
    createdAt: "2h ago",
    messages: [
      {
        id: "sm1",
        sender: "ai",
        text: "Hi Brooke! Thanks for messaging Solene. Based on your pigment goal, our 3-session BBL series saves ~$348. Want Thu 3 PM or Sat 11:30 AM?",
        time: "8:30 AM",
      },
    ],
  },
  {
    id: "spa-lead-6",
    name: "Nadia Okafor",
    phone: "(480) 555-0119",
    email: "nadia.o@example.com",
    treatmentInterest: "Signature HydraFacial & LED",
    planLabel: "VIP Glow Membership",
    lifetimeValue: 2150,
    estSavings: 344,
    score: 79,
    stage: "ig-lead",
    source: "IG Story Reply",
    createdAt: "3h ago",
    messages: [
      {
        id: "sm1",
        sender: "guest",
        text: "Do you have any Friday facial spots open this week for event prep?",
        time: "8:02 AM",
      },
      {
        id: "sm2",
        sender: "ai",
        text: "Hi Nadia! We have one calm 60-min HydraFacial + red LED block open Friday morning. Want me to hold it for you?",
        time: "8:02 AM",
      },
    ],
  },
];

export const CRM_SIMULATED_LEADS: Omit<CrmLead, "id" | "createdAt">[] = [
  {
    name: "Chloe Lindqvist",
    phone: "(480) 555-0197",
    email: "chloe.l@example.com",
    treatmentInterest: "Collagen Biostimulator Series",
    planLabel: "VIP Glow Membership",
    lifetimeValue: 4100,
    estSavings: 656,
    score: 95,
    stage: "ig-lead",
    source: "Instagram Reel Ad",
    messages: [
      {
        id: "sim-s1",
        sender: "guest",
        text: "Interested in the collagen series + VIP Glow Membership pricing for Scottsdale!",
        time: "Just now",
      },
      {
        id: "sim-s2",
        sender: "ai",
        text: "Hi Chloe! Solene Concierge here. Your Collagen + VIP preview saves ~$656/yr. Want to peek at Thursday 11 AM or Friday 10:15 AM?",
        time: "Just now",
      },
    ],
  },
  {
    name: "Tessa Morgan",
    phone: "(512) 555-0151",
    email: "tessa.m@example.com",
    treatmentInterest: "BBL Laser + HydraFacial",
    planLabel: "3-Session Curated Series",
    lifetimeValue: 2850,
    estSavings: 342,
    score: 91,
    stage: "ig-lead",
    source: "Web Glow Quiz",
    messages: [
      {
        id: "sim-s1",
        sender: "ai",
        text: "Hi Tessa! Thanks for completing the Solene Glow Matcher. Is there downtime after BBL laser? Most guests only feel mild warmth for a few hours.",
        time: "Just now",
      },
    ],
  },
  {
    name: "Simone Park",
    phone: "(480) 555-0168",
    email: "simone.p@example.com",
    treatmentInterest: "Neuromodulators & Balance",
    planLabel: "VIP Glow Membership",
    lifetimeValue: 2640,
    estSavings: 422,
    score: 89,
    stage: "ig-lead",
    source: "Instagram DM",
    messages: [
      {
        id: "sim-s1",
        sender: "guest",
        text: "Hi! Looking for subtle forehead softening before my engagement photos next month.",
        time: "Just now",
      },
      {
        id: "sim-s2",
        sender: "ai",
        text: "Congrats Simone! Timing is ideal. Two weeks ahead lets micro-doses settle naturally. Holding Thu 3 PM with Maya if you'd like it.",
        time: "Just now",
      },
    ],
  },
];
