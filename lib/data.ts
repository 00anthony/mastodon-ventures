export const pastClients: string[] = [
  "GALLEY HOSPITALITY GROUP",
  "CASA VERDE RESTAURANT CO.",
  "UNION TABLE HOLDINGS",
  "BLUE HERON DINING",
  "NORTH FORK KITCHENS",
  "ARBOR & ASH",
  "SALT LINE HOSPITALITY",
  "PROVISION PARTNERS",
  "IRONWOOD RESTAURANT GROUP",
  "HARLOW & CO. DINING",
];

export type Deal = {
  id: string;
  name: string;
  sector: string;
  ev: string;
  type: string;
  units: string;
  /**
   * Path under /public to a client logo, e.g. "/portfolio/logos/casa-verde.png".
   * Leave undefined to fall back to the generated monogram placeholder —
   * see components/DealLogo.tsx. Drop real logo files in
   * public/portfolio/logos/ and point here once you have them.
   */
  logo?: string;
  /**
   * Path under /public to a background photo shown at low opacity behind
   * the card content, e.g. "/portfolio/backgrounds/casa-verde.jpg". Leave
   * undefined to fall back to the default subtle texture placeholder.
   * Drop real photos in public/portfolio/backgrounds/ and point here.
   */
  backgroundImage?: string;
  /**
   * Optional metallic highlight badge — use whatever's most compelling for
   * that deal: headquarters, timeline, industry vertical, a growth metric,
   * anything worth calling out beyond the standard EV/type/units footer.
   */
  highlight?: {
    label: string;
    value: string;
  };
};

export const deals: Deal[] = [
  {
    id: "01",
    name: "Casa Verde Restaurant Co.",
    sector: "Fast-Casual Mexican",
    ev: "$86M",
    type: "Sell-Side Advisory",
    units: "42 units",
    backgroundImage: "/portfolio/backgrounds/blurred-small-empty-restaurant.jpg",
    highlight: { label: "Headquarters", value: "Austin, TX" },
  },
  {
    id: "02",
    name: "Union Table Holdings",
    sector: "Full-Service American",
    ev: "$214M",
    type: "Recapitalization",
    units: "68 units",
    backgroundImage: "/portfolio/backgrounds/empty-restaurant.jpg",
    highlight: { label: "Timeline", value: "14 weeks" },
  },
  {
    id: "03",
    name: "North Fork Kitchens",
    sector: "Multi-Brand Platform",
    ev: "$340M",
    type: "Buy-Side Advisory",
    units: "5 concepts",
    backgroundImage: "/portfolio/backgrounds/commercial-kitchen-light.jpg",
    highlight: { label: "EBITDA Margin", value: "18.4%" },
  },
  {
    id: "04",
    name: "Arbor & Ash",
    sector: "Upscale Casual Dining",
    ev: "$58M",
    type: "Sell-Side Advisory",
    units: "19 units",
    backgroundImage: "/portfolio/backgrounds/fancy-restaurant.jpg",
    highlight: { label: "Same-Store Sales", value: "+11% YoY" },
  },
  {
    id: "05",
    name: "Salt Line Hospitality",
    sector: "Coastal Seafood",
    ev: "$128M",
    type: "Growth Equity",
    units: "27 units",
    backgroundImage: "/portfolio/backgrounds/silhoutted-beachside-restaurant.png",
    highlight: { label: "Headquarters", value: "Charleston, SC" },
  },
  {
    id: "06",
    name: "Provision Partners",
    sector: "Quick-Service Platform",
    ev: "$395M",
    type: "Sell-Side Advisory",
    units: "210 units",
    backgroundImage: "/portfolio/backgrounds/food-truck.png",
    highlight: { label: "Timeline", value: "22 weeks" },
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: "01",
    title: "Sell-Side Advisory",
    description:
      "We position multi-unit restaurant groups for exit, running a disciplined process that identifies the right buyer universe and protects value at every stage of negotiation.",
  },
  {
    id: "02",
    title: "Buy-Side & Acquisition Sourcing",
    description:
      "For platforms and sponsors actively acquiring, we originate proprietary deal flow and underwrite targets against your specific growth thesis.",
  },
  {
    id: "03",
    title: "Recapitalization & Growth Equity",
    description:
      "We structure partial liquidity events and growth capital raises that let operators take chips off the table while retaining control of what they built.",
  },
  {
    id: "04",
    title: "Valuation & Market Positioning",
    description:
      "Restaurant valuation requires more than a revenue multiple. We build the operating narrative that translates unit economics into enterprise value.",
  },
  {
    id: "05",
    title: "Deal Structuring & Negotiation",
    description:
      "From earnouts to real estate carve-outs, we structure terms that anticipate the specific complications of multi-unit hospitality transactions.",
  },
  {
    id: "06",
    title: "Post-Close Transition Advisory",
    description:
      "The work continues after signing. We advise founders and management teams through the integration period that determines whether a deal actually succeeds.",
  },
];

export type ProcessStep = {
  id: string;
  title: string;
  description: string;
  duration: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "01",
    title: "Origination & Positioning",
    description:
      "We study your unit economics, brand trajectory, and ownership goals to build the narrative buyers respond to before a single conversation begins.",
    duration: "Weeks 1–3",
  },
  {
    id: "02",
    title: "Diligence & Valuation",
    description:
      "A ground-up financial model and operating review, benchmarked against comparable restaurant transactions in your segment and format.",
    duration: "Weeks 3–6",
  },
  {
    id: "03",
    title: "Marketing & Buyer Cultivation",
    description:
      "Confidential outreach to a curated universe of strategic and financial buyers, run in parallel to create genuine competitive tension.",
    duration: "Weeks 6–10",
  },
  {
    id: "04",
    title: "Negotiation & Structuring",
    description:
      "We negotiate price and terms simultaneously, structuring around real estate, earnouts, and management continuity before a term sheet is signed.",
    duration: "Weeks 10–14",
  },
  {
    id: "05",
    title: "Close & Transition",
    description:
      "We stay engaged through closing and the first 100 days after, so the deal that looked good on paper performs the same way in the kitchen.",
    duration: "Weeks 14–18",
  },
];

export type Review = {
  quote: string;
  name: string;
  role: string;
};

export const reviews: Review[] = [
  {
    quote:
      "Mastodon understood our unit economics better than advisors we'd worked with for a decade. They spoke our language and the buyer's, at the same time.",
    name: "J. Calloway",
    role: "Founder, Casa Verde Restaurant Co.",
  },
  {
    quote:
      "We ran a process with a generalist bank two years earlier and it went nowhere. Mastodon closed ours in seventeen weeks, at a materially better multiple.",
    name: "R. Okafor",
    role: "CEO, Union Table Holdings",
  },
  {
    quote:
      "They found us three off-market platforms we never would have sourced ourselves. That's the entire value of a specialist advisor.",
    name: "M. Vance",
    role: "Managing Partner, Ironwood Capital",
  },
  {
    quote:
      "Discreet, rigorous, and completely unsentimental about the numbers when it mattered. Exactly what you want on the other side of the table.",
    name: "T. Salazar",
    role: "Founder, Salt Line Hospitality",
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What size companies does Mastodon Ventures work with?",
    answer:
      "We work exclusively with multi-unit restaurant and hospitality groups with enterprise values between $20 million and $400 million. This range is deliberate — it's where operators need institutional-grade process without losing the operating detail that generalist banks often miss.",
  },
  {
    question: "Do you only represent sellers?",
    answer:
      "No. Roughly half of our engagements are buy-side or growth-equity mandates for platforms and sponsors actively acquiring restaurant concepts. The other half are sell-side and recapitalization engagements for founders and operators.",
  },
  {
    question: "How long does a typical engagement take?",
    answer:
      "Most sell-side processes run 16 to 20 weeks from engagement to close, depending on diligence complexity and buyer universe. We'll give you a realistic timeline specific to your business before you sign anything.",
  },
  {
    question: "What makes restaurant M&A different from other sectors?",
    answer:
      "Real estate exposure, franchise agreements, labor structure, and same-store sales volatility all require sector-specific underwriting. A restaurant group's value lives in operating detail that a generalist model will miss entirely.",
  },
  {
    question: "Is our engagement kept confidential?",
    answer:
      "Yes. Every process begins under NDA, and outreach is conducted under a blind teaser until a buyer has been qualified. Your employees, landlords, and franchisors are never contacted without your explicit direction.",
  },
  {
    question: "Do you run a broad auction or a targeted process?",
    answer:
      "That depends on your goals. Some engagements call for a wide competitive process; others call for a narrow, quiet conversation with three or four qualified parties. We'll recommend an approach once we understand what you're optimizing for.",
  },
];
