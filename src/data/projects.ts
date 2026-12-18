export type ProjectCategory =
  | "Construction"
  | "Technology"
  | "Agriculture"
  | "Energy"
  | "Real Estate";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  client: string;
  subsidiaryName: string;
  subsidiarySlug: string;
  year: string;
  status: "Completed" | "Ongoing" | "Active Platform";
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  featuredCaseStudy?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Construction",
  "Technology",
  "Agriculture",
  "Energy",
  "Real Estate",
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "urban-housing-development",
    title: "Urban Housing Development",
    category: "Construction",
    location: "Lagos, Nigeria",
    client: "City Housing Authority",
    subsidiaryName: "BemsStraz Construction Ltd",
    subsidiarySlug: "bemsstraz-construction",
    year: "2024",
    status: "Completed",
    image: "/images/urban-apartments.jpg",
    summary:
      "Large-scale sustainable urban residential development combining structural resilience, modern architectural aesthetics, and cost-efficient green building methods.",
    challenge:
      "Develop sustainable, affordable housing for rapidly growing urban populations while keeping construction timelines tight and minimizing environmental footprint.",
    solution:
      "Applied innovative architectural design, green building materials, and end-to-end project supervision to significantly reduce lifecycle costs and environmental impact without compromising structural safety.",
    outcomes: [
      "Delivered on schedule and within public-sector budget benchmarks",
      "Eco-friendly material engineering lowered thermal and energy overhead",
      "Enhanced urban community livability and modern infrastructure connectivity",
    ],
    featuredCaseStudy: true,
  },
  {
    slug: "smartairs-platform",
    title: "SmartIRS Digital IGR Platform",
    category: "Technology",
    location: "Edo, Abia & Imo States, Nigeria",
    client: "Nigerian State Internal Revenue Services (Edo, Abia & Imo)",
    subsidiaryName: "SmartAIRS Gov Technologies Ltd",
    subsidiarySlug: "smartairs-gov",
    year: "2024",
    status: "Active Platform",
    image: "/images/project-smartirs-app.jpg",
    summary:
      "Digital Internally Generated Revenue (IGR) and tax collection operating system powering multi-channel state tax assessment, instant e-receipts, and POS/NFC transit collections across Edo (Smarteirs), Abia (SmartAirs), and Imo (SmartIIRS).",
    challenge:
      "Sub-national governments lost substantial revenue to manual cash handling, paper receipts, fragmented bank accounts, and limited transparency across state MDAs, markets, and daily transport corridors.",
    solution:
      "Deployed the unified SmartIRS application (smartairs.tax) integrating web portals, mobile apps, USSD, SmartTrip Connect NFC cards, Access Bank & Signature Bank POS terminals, and Interswitch, Hydrogen, and Blusalt rails with automated NIN/BVN verification and Tax Clearance Certificates.",
    outcomes: [
      "Operational across 3 Nigerian states (including active Edo State Smarteirs & Abia SmartAirs deployments) serving 1.1M+ taxpayers",
      "Over ₦180M+ in tracked platform revenue alongside 10,000+ NFC cards and SmartTrip Connect transport rollouts",
      "Complete terminal Wrapper SDK & banking switch integration eliminating cash and paper-receipt leakages",
    ],
    featuredCaseStudy: true,
  },
  {
    slug: "studio-arella-platform",
    title: "Studio Arella Creator & Digital Screen Platform",
    category: "Technology",
    location: "Nigeria (studioarella.com)",
    client: "Advertisers, Podcasters & Digital Screen Owners",
    subsidiaryName: "Studio Arella",
    subsidiarySlug: "studio-arella",
    year: "2025",
    status: "Active Platform",
    image: "/images/project-studio-arella-app.jpg",
    summary:
      "Full-stack web and creator mobile platform powering 4K digital billboard campaigns, acoustically treated podcast studio bookings, podcast publishing, ad creative management, and instant NGN wallet settlements.",
    challenge:
      "Media buyers, podcasters, and screen owners lacked a unified platform combining live digital screen inventory, studio session reservations, and automated multi-rail Nigerian payment reconciliation without double-booking conflicts.",
    solution:
      "Engineered a Next.js, TypeScript, and Node.js/Express + PostgreSQL platform (api.studioarella.com) featuring 5-minute conflict-free slot locking for both billboard campaigns and podcast studio bookings, Google One-Tap + 2FA/OTP authentication, creator show publishing, and integrated NGN Wallet, saved-card, and Monnify checkout rails.",
    outcomes: [
      "Unified 2-step hold-and-pay booking engine eliminating scheduling conflicts across screens and studio rooms",
      "Dual-sided marketplace serving advertisers, podcast creators, and verified screen owners",
      "Multi-rail NGN settlement combining in-app wallets, saved card authorizations, and Monnify checkout verification",
    ],
    featuredCaseStudy: true,
  },
  {
    slug: "bems-farms-ecommerce",
    title: "Bems Farms Digital Storefront & E-Commerce App",
    category: "Technology",
    location: "Nigeria (bemsfarms.com)",
    client: "Retail Households, Hospitality & Agribusiness Buyers",
    subsidiaryName: "Bems Farms",
    subsidiarySlug: "bems-farms",
    year: "2025",
    status: "Active Platform",
    image: "/images/project-bems-farms-app.jpg",
    summary:
      "Direct-to-consumer and wholesale agribusiness e-commerce web app (bemsfarms.com) connecting fresh Nigerian harvests, Bems Originals packaged staples, cold-pressed oils, and retail store stock straight to shoppers online.",
    challenge:
      "Fresh farm harvests and everyday pantry staples faced fragmented ordering workflows, low product authenticity transparency, and middleman friction between farm operations, grocery retail, and end buyers.",
    solution:
      "Built the installable BemsFarms web application (PWA) uniting curated category shopping, Bems Originals packaged lines, Chef Bems culinary guides, product verification, live delivery tracking, and instant search across fresh harvests and staples.",
    outcomes: [
      "Unified online storefront for fresh produce, stone-free grains, pantry staples, and Bems Originals",
      "Installable Progressive Web App (PWA) experience with order history, verification, and delivery tracking",
      "Real-time inventory alignment with the Bems Farms Premium Grocery physical outlet",
    ],
    featuredCaseStudy: true,
  },
  {
    slug: "chef-bems-ai",
    title: "Chef Bems — AI Kitchen & Shopping Assistant",
    category: "Technology",
    location: "Abia State & Nationwide",
    client: "Bems Farms Shoppers & Home Cooks",
    subsidiaryName: "Bems Farms",
    subsidiarySlug: "bems-farms",
    year: "2026",
    status: "Active Platform",
    image: "/images/project-chef-bems-ai.jpg",
    summary:
      "Conversational grocery assistant for Bems Farms (bemsfarms.com/chef-bems) that turns 'I want to cook jollof for six' into a priced, in-stock shopping list already in the customer's cart—checking the shelf before it asks a single question.",
    challenge:
      "Online grocery shoppers know what they want to cook—from Egusi and Jollof rice to weekly household meals—but face friction verifying real-time shelf availability, calculating exact ingredient quantities and live Naira (₦) totals, respecting allergies or dietary rules, and adding every item to cart one by one.",
    solution:
      "Engineered an n8n-orchestrated agent platform (api.bemsfarms.com) running Claude Sonnet 5.5 over an 11-tool retail stack, featuring deterministic server-side pricing from the inventory price book, category-aware ingredient matching, allergy and dietary hard rules, live substitution with stock re-verification, camera kitchen-item scanning, saved recipe threads, admin health prescriptions, and one-tap cart handoff.",
    outcomes: [
      "Stock-first meal planning that verifies every core ingredient before asking about servings or budget, so no customer is sold a dish the shelf can't make",
      "Zero-hallucination pricing rendered strictly from the shop's own inventory records, keeping chat and cart permanently in sync in Naira (₦)",
      "Allergy-safe substitution engine that finds a swap, confirms real-time stock, and carries the order straight on without restarting the conversation",
      "Personalized dietary suggestions, weekly meal plans, and daily eating timetables alongside camera kitchen-item scanning and step-by-step cooking instructions",
    ],
    featuredCaseStudy: true,
  },
  {
    slug: "graciafab-ecommerce",
    title: "GraciaFab Beauty & Lifestyle E-Commerce Store",
    category: "Technology",
    location: "Abia State & Nationwide",
    client: "Beauty, Skincare & Lifestyle Shoppers",
    subsidiaryName: "GraciaFab",
    subsidiarySlug: "graciafab",
    year: "2026",
    status: "Active Platform",
    image: "/images/project-gracia-fab-app.jpg",
    summary:
      "Curated beauty, skincare, and lifestyle e-commerce storefront (graciafab.com) featuring a personalized My Vanity profile experience, Beauty Advisor guidance, an Ask AI Concierge assistant, and instant Naira (₦) bag checkout.",
    challenge:
      "Beauty and skincare shoppers browsing multiple brands online often struggle to match products to their personal skin profile, discover curated new arrivals, and get quick guidance without visiting a physical store.",
    solution:
      "Built the GraciaFab online store with a dedicated My Vanity profile hub for personalized picks, a Beauty Advisor and Ask AI Concierge assistant, brand-tagged product cards in Naira (₦), live search, account management, and one-tap Add to bag shopping.",
    outcomes: [
      "Personalized My Vanity shopping experience with profile-driven product recommendations",
      "Integrated Beauty Advisor and Ask AI Concierge support directly inside the storefront",
      "Curated multi-brand skincare catalog with transparent Naira (₦) pricing and instant bag checkout",
    ],
    featuredCaseStudy: true,
  },
  {
    slug: "bems-farms-expansion",
    title: "BEMS Farms Sustainable Expansion",
    category: "Agriculture",
    location: "Abuja, Nigeria",
    client: "Local & Regional Agribusiness Partners",
    subsidiaryName: "Bems Farms",
    subsidiarySlug: "bems-farms",
    year: "2024",
    status: "Ongoing",
    image: "/images/bems-farms-store.jpg",
    summary:
      "Modern multi-crop agricultural expansion integrating precision irrigation, soil health research, humane livestock operations, and renewable farm infrastructure.",
    challenge:
      "Scale year-round crop yield and reliable fresh food supply chains while preserving soil fertility and reducing dependence on high-emission farming inputs.",
    solution:
      "Deployed precision irrigation systems, structured crop rotation, organic soil management, and direct agribusiness distribution channels connecting farms to retailers.",
    outcomes: [
      "Higher seasonal crop yields with measurable soil conservation",
      "Strengthened local-to-regional agricultural supply chains",
      "Integrated waste reduction and renewable energy across farm operations",
    ],
    featuredCaseStudy: true,
  },
  {
    slug: "petroswift-fuel-management",
    title: "PetroSwift Digital Fuel Platform",
    category: "Energy",
    location: "Nationwide, Nigeria",
    client: "Commercial Fleets & Individual Consumers",
    subsidiaryName: "Zi-Bems Oil Ltd",
    subsidiarySlug: "zi-bems-oil",
    year: "2024",
    status: "Active Platform",
    image: "/images/petroleum-depot.jpg",
    summary:
      "End-to-end digital fuel procurement and delivery platform uniting transparent pricing, flexible payment workflows, and real-time order tracking.",
    challenge:
      "Commercial and individual fuel buyers faced opaque pricing, unpredictable delivery schedules, and fragmented account management across energy vendors.",
    solution:
      "Built and integrated PetroSwift directly into Zi-Bems Oil & Gas procurement and logistics operations, offering unified ordering, flexible payment options, and live delivery tracking.",
    outcomes: [
      "Transparent real-time pricing and streamlined digital ordering",
      "Reliable end-to-end delivery visibility for commercial accounts",
      "Faster order fulfillment backed by dedicated customer support",
    ],
  },
  {
    slug: "green-city-estates",
    title: "Green City Estates",
    category: "Real Estate",
    location: "Lagos, Nigeria",
    client: "Private & Institutional Real Estate Investors",
    subsidiaryName: "BemsStraz Construction Ltd",
    subsidiarySlug: "bemsstraz-construction",
    year: "2025",
    status: "Ongoing",
    image: "/images/abuja-towers.jpg",
    summary:
      "Master-planned residential and mixed-use estate combining eco-conscious urban design, dependable utilities, and long-term property management.",
    challenge:
      "Meet rising demand for high-integrity residential communities that balance investment appreciation, dependable civil utilities, and green spatial planning.",
    solution:
      "Coordinated full-lifecycle property development, civil roadways, drainage infrastructure, green landscaping, and ongoing asset valuation and management.",
    outcomes: [
      "High-standard civil engineering integrated from site groundwork up",
      "Eco-conscious master plan tailored for long-term property appreciation",
      "Turnkey advisory, leasing, and post-handover estate management",
    ],
  },
];
