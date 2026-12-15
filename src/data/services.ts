export type ServicePracticeGroup =
  | "Technology & Digital"
  | "Energy, Infrastructure & Assets"
  | "Commerce, Media & Lifestyle";

export interface ServiceNavItem {
  id: string;
  code: string;
  title: string;
  shortSubtitle: string;
  group: ServicePracticeGroup;
  tagline: string;
  summary: string;
  highlights: string[];
  subsidiaryName: string;
  subsidiarySlug: string;
  previewImage: string;
}

export const SERVICE_PRACTICE_GROUPS: ServicePracticeGroup[] = [
  "Technology & Digital",
  "Energy, Infrastructure & Assets",
  "Commerce, Media & Lifestyle",
];

export const SERVICE_NAV_ITEMS: ServiceNavItem[] = [
  {
    id: "technology",
    code: "01",
    title: "Technology Solutions",
    shortSubtitle: "Custom software, cloud & AI",
    group: "Technology & Digital",
    tagline: "Empowering Businesses through Advanced Technology",
    summary:
      "Tailored enterprise software, digital transformation strategies, business intelligence, and scalable cloud integrations.",
    highlights: [
      "Custom Software Development",
      "Digital Transformation Strategies",
      "Data Analytics & Business Intelligence",
      "Cloud Solutions & Integrations",
    ],
    subsidiaryName: "BemsSoft Hub Ltd",
    subsidiarySlug: "bemssoft-hub",
    previewImage:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=85",
  },
  {
    id: "institute",
    code: "02",
    title: "Institute of Technology",
    shortSubtitle: "Executive certifications & tech labs",
    group: "Technology & Digital",
    tagline: "Shaping Future Innovators through Quality Education",
    summary:
      "Hands-on technical programs, global certifications, and corporate upskilling across software, AI, and cybersecurity.",
    highlights: [
      "Software Development & Coding",
      "AI & Machine Learning",
      "Network & Cybersecurity",
      "Project Management & Business Analysis",
    ],
    subsidiaryName: "Bems Institute of Technology",
    subsidiarySlug: "bems-institute-of-technology",
    previewImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=85",
  },
  {
    id: "tech-support",
    code: "03",
    title: "Technical Support & Hardware",
    shortSubtitle: "Enterprise IT setup & optimization",
    group: "Technology & Digital",
    tagline: "Ensuring Reliable Operations with Quality Tech Support",
    summary:
      "End-to-end IT infrastructure setup, hardware lifecycle maintenance, and proactive on-site and remote assistance.",
    highlights: [
      "IT Infrastructure Setup & Support",
      "Hardware Installation & Maintenance",
      "On-Site & Remote Technical Assistance",
      "System Troubleshooting & Optimization",
    ],
    subsidiaryName: "Bems Network Ltd",
    subsidiarySlug: "bems-network",
    previewImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=85",
  },
  {
    id: "ict-hub",
    code: "04",
    title: "ICT Hub & Networking",
    shortSubtitle: "Innovation workspace & accelerators",
    group: "Technology & Digital",
    tagline: "Driving Innovation in Information & Communication Technology",
    summary:
      "Dynamic innovation workspace offering co-working infrastructure, startup mentorship, workshops, and cutting-edge tools.",
    highlights: [
      "Workspace & Co-Working Facilities",
      "Mentorship & Accelerator Programs",
      "Networking Events & Workshops",
      "Access to Cutting-Edge Tech & Tools",
    ],
    subsidiaryName: "The ICT Hub",
    subsidiarySlug: "the-ict-hub",
    previewImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85",
  },
  {
    id: "oil-gas",
    code: "05",
    title: "Oil & Gas Services",
    shortSubtitle: "Upstream support, pipelines & energy",
    group: "Energy, Infrastructure & Assets",
    tagline: "Powering Progress with Responsible Energy Solutions",
    summary:
      "Trusted energy partner optimizing oil and gas operations through safety consulting, pipeline engineering, and supply chain execution.",
    highlights: [
      "Exploration & Extraction Support",
      "Pipeline Installation & Maintenance",
      "Environmental & Safety Consulting",
      "Oil & Gas Supply Chain Management",
    ],
    subsidiaryName: "Zi-Bems Oil Ltd",
    subsidiarySlug: "zi-bems-oil",
    previewImage: "/images/petroleum-depot.jpg",
  },
  {
    id: "construction",
    code: "06",
    title: "Construction & Infrastructure",
    shortSubtitle: "Civil engineering & turnkey builds",
    group: "Energy, Infrastructure & Assets",
    tagline: "Building a Resilient Future with Quality Construction",
    summary:
      "Full-lifecycle residential, commercial, and civil infrastructure delivery anchored on structural safety and sustainability.",
    highlights: [
      "Residential & Commercial Construction",
      "Infrastructure & Civil Engineering",
      "Green Building & Eco-Friendly Solutions",
      "Project Management & Site Supervision",
    ],
    subsidiaryName: "BemsStraz Construction Ltd",
    subsidiarySlug: "bemsstraz-construction",
    previewImage: "/images/construction-site.jpg",
  },
  {
    id: "real-estate",
    code: "07",
    title: "Real Estate Services",
    shortSubtitle: "Development, advisory & valuation",
    group: "Energy, Infrastructure & Assets",
    tagline: "End-to-End Property Solutions for Investors & Institutions",
    summary:
      "Comprehensive real estate investment, property development, sales, leasing, management, and independent valuation.",
    highlights: [
      "Property Development & Investment",
      "Property Sales & Leasing",
      "Real Estate Consultancy",
      "Property Management & Valuation",
    ],
    subsidiaryName: "BemsStraz Construction Ltd",
    subsidiarySlug: "bemsstraz-construction",
    previewImage: "/images/urban-apartments.jpg",
  },
  {
    id: "agriculture",
    code: "08",
    title: "Agricultural Services",
    shortSubtitle: "Mechanization & sustainable farming",
    group: "Energy, Infrastructure & Assets",
    tagline: "Cultivating a Sustainable Future through Agriculture",
    summary:
      "Modern crop planning, agricultural mechanization, sustainable farm operations, and institutional agribusiness support.",
    highlights: [
      "Farm Setup & Crop Planning",
      "Agricultural Tech & Mechanization",
      "Sustainable Farming Practices",
      "Training & Support for Agribusinesses",
    ],
    subsidiaryName: "Bems Farms",
    subsidiarySlug: "bems-farms",
    previewImage: "/images/farm-cassava-maize.jpg",
  },
  {
    id: "logistics",
    code: "09",
    title: "Logistics & Trading",
    shortSubtitle: "Freight, warehousing & distribution",
    group: "Commerce, Media & Lifestyle",
    tagline: "Delivering Excellence in Logistics & Supply Chain Management",
    summary:
      "Fast, cost-effective freight management, warehousing, inventory optimization, and dependable last-mile delivery.",
    highlights: [
      "Freight & Cargo Management",
      "Warehousing & Distribution",
      "Inventory & Supply Chain Solutions",
      "Last-Mile Delivery Services",
    ],
    subsidiaryName: "Swift Logistics Inc.",
    subsidiarySlug: "swift-logistics",
    previewImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=85",
  },
  {
    id: "retail",
    code: "10",
    title: "Computer & Electronics Retail",
    shortSubtitle: "Enterprise hardware & installation",
    group: "Commerce, Media & Lifestyle",
    tagline: "Top-Tier Technology Products with Expert Installation",
    summary:
      "Trusted laptops, workstations, networking devices, and components backed by professional setup and configuration.",
    highlights: [
      "Laptops, Desktops & Smartphones",
      "Processors, Storage & Components",
      "Printers & Networking Hardware",
      "Professional Setup & Configuration",
    ],
    subsidiaryName: "The ICT Hub",
    subsidiarySlug: "the-ict-hub",
    previewImage:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=85",
  },
  {
    id: "podcast",
    code: "11",
    title: "Podcast Studio Services",
    shortSubtitle: "Audio production & sound engineering",
    group: "Commerce, Media & Lifestyle",
    tagline: "Creating Excellence in Sound & Media Production",
    summary:
      "Broadcast-ready recording, mixing, mastering, voice-over, and podcast production in a state-of-the-art studio.",
    highlights: [
      "Audio Recording & Mixing",
      "Sound Engineering & Editing",
      "Voice-Over & Podcast Production",
      "Music Composition & Arrangement",
    ],
    subsidiaryName: "Studio Arella",
    subsidiarySlug: "studio-arella",
    previewImage:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=85",
  },
  {
    id: "fashion",
    code: "12",
    title: "Fashion, Beauty & Rentals",
    shortSubtitle: "Bespoke styling, weddings & décor",
    group: "Commerce, Media & Lifestyle",
    tagline: "Elevating Fashion, Beauty & Luxury Event Experiences",
    summary:
      "Curated fashion consultation, beauty services, bridal wear rentals, and full-scale wedding and event coordination.",
    highlights: [
      "Fashion Design & Consultation",
      "Beauty & Personal Care Services",
      "Wedding & Bridal Wear Rentals",
      "Custom Apparel & Event Décor",
    ],
    subsidiaryName: "GraciaFab",
    subsidiarySlug: "graciafab",
    previewImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85",
  },
];
