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
    image: "/project_housing.png",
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
    title: "SmartAirs Platform",
    category: "Technology",
    location: "Lagos & Abuja, Nigeria",
    client: "Enterprise & Institutional Facilities",
    subsidiaryName: "BemsSoft Hub Ltd",
    subsidiarySlug: "bemssoft-hub",
    year: "2024",
    status: "Active Platform",
    image: "/project_smartairs.png",
    summary:
      "Intelligent IoT air quality management platform enabling real-time environmental monitoring, analytics, and automated health compliance alerts.",
    challenge:
      "Organizations and urban operators lacked reliable, real-time visibility into indoor and ambient air quality across commercial complexes and institutional campuses.",
    solution:
      "Engineered a cloud-connected sensor telemetry and analytics platform integrating live dashboards, predictive alerts, and scalable API reporting.",
    outcomes: [
      "Continuous real-time air quality telemetry across monitored sites",
      "Automated threshold notifications supporting ESG and workplace safety",
      "Scalable cloud architecture designed for multi-site institutional rollout",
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
    image: "/project_farms.png",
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
    image: "/project_petroswift.png",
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
    image: "/project_green_city.png",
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
