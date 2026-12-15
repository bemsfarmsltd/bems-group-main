export type ServicePracticeGroup =
  | "Technology & Digital"
  | "Energy, Infrastructure & Assets"
  | "Commerce, Media & Lifestyle";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceNavItem {
  id: string;
  code: string;
  title: string;
  shortSubtitle: string;
  group: ServicePracticeGroup;
  tagline: string;
  summary: string;
  highlights: string[];
  overview: string[];
  deliverables: ServiceDeliverable[];
  idealFor: string[];
  whyBems: string[];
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
    tagline: "Empowering Businesses & Governments through Advanced Technology",
    summary:
      "Tailored enterprise software, digital transformation strategies, GovTech platforms, business intelligence, and scalable cloud integrations.",
    highlights: [
      "Custom Software Development",
      "Digital Transformation Strategies",
      "Data Analytics & Business Intelligence",
      "Cloud Solutions & Integrations",
    ],
    overview: [
      "Through BemsSoft Hub Ltd (RC 7270518) and SmartAIRS Gov Technologies Ltd, BEMS GROUP architects, develops, and maintains mission-critical software systems built for Nigerian institutions, commercial enterprises, and public-sector agencies.",
      "Our engineering portfolio spans enterprise security systems built for the Nigerian Army Headquarters (Abuja), state-wide digital Internally Generated Revenue platforms via SmartIRS (serving Edo, Abia, and Imo states), university digital libraries, and commercial SaaS platforms including EduClouds, SchoolCloud, BemsPay, OmniPresence, Swift Workflow, and 247 Security.",
    ],
    deliverables: [
      {
        title: "Custom Enterprise Software & Portals",
        description:
          "Full-stack web and mobile applications tailored around operational workflows, security clearances, and institutional compliance.",
      },
      {
        title: "GovTech & Digital Revenue Systems",
        description:
          "End-to-end tax assessment, e-receipting, banking switch integrations (Interswitch, NIBSS, Paystack, Access, Moniepoint), and MDA reconciliations.",
      },
      {
        title: "AI Automation & Workflow Engines",
        description:
          "Process automation (Swift Workflow), predictive telemetry, and analytics dashboards reducing manual bottlenecks across organizations.",
      },
      {
        title: "Cloud Migration, APIs & System Integration",
        description:
          "Scalable cloud architectures connecting legacy databases, POS terminals, NFC cards, identity verification (NIN/BVN), and real-time logging.",
      },
    ],
    idealFor: [
      "State Internal Revenue Services & Public Agencies",
      "Financial Institutions & Microfinance Banks",
      "Universities, Hospitals & Large Enterprises",
      "Faith Communities & Multi-Branch Organizations",
    ],
    whyBems: [
      "Proven institutional delivery including Nigerian Army HQ Abuja, Abia State Government, MOUAU Umudike, and Life Line Assembly UK",
      "Direct integrations with Interswitch, NIBSS, Paystack, Flutterwave, GTBank, Access Bank, Moniepoint, Squad, and Termii",
      "Backed by indigenous software engineers operating across Abuja, Umuahia, Okigwe, and Accra",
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
    tagline: "Aspire! Learn!! Succeed!!! — Shaping Future Innovators",
    summary:
      "Hands-on technical programs, global certifications, and corporate upskilling across software, AI, cybersecurity, and vocational digital skills.",
    highlights: [
      "Software Development & Coding",
      "AI & Machine Learning",
      "Network & Cybersecurity",
      "Project Management & Business Analysis",
    ],
    overview: [
      "Bems Institute of Technology & Vocational Studies (www.bemsinstitute.com) is BEMS GROUP's dedicated capacity-building arm, bridging classroom education with practical industry readiness through modern labs and instructor-led bootcamps.",
      "Co-founded within an ecosystem anchored by Abia Tech Innovation Network (ATIN) and ISN Hubs—and backed by institutional collaborations including El Roi London University—the Institute trains students, civil servants, and corporate teams across emerging technologies and project execution.",
    ],
    deliverables: [
      {
        title: "Full-Stack Software & Web Engineering Tracks",
        description:
          "Project-based coding cohorts covering modern web, mobile, cloud deployment, and database engineering.",
      },
      {
        title: "AI, Blockchain & Data Science Specializations",
        description:
          "Practical applied analytics, machine learning workflows, and decentralized technology fundamentals.",
      },
      {
        title: "Networking & Cybersecurity Labs",
        description:
          "Hands-on network architecture, perimeter defense, and digital security administration in equipped lab environments.",
      },
      {
        title: "Corporate & Government Workforce Training",
        description:
          "Customized executive workshops in IT service delivery, digital productivity, project management, and business analysis.",
      },
    ],
    idealFor: [
      "Graduates, Students & Aspiring Tech Talent",
      "Corporate IT Departments Seeking Upskilling",
      "Public-Sector Agencies Modernizing Digital Staff",
      "Universities & Educational Institutions",
    ],
    whyBems: [
      "Awarded Outstanding ICT Provider of the Year (NAPPS, Abia State) for educational technology impact",
      "Founding institutional roots in ATIN and ISN Hubs nurturing local tech talent since 2002–2004",
      "Real internship pathways across BEMS GROUP's active software, telecom, and civil engineering teams",
    ],
    subsidiaryName: "Bems Institute of Technology",
    subsidiarySlug: "bems-institute-of-technology",
    previewImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=85",
  },
  {
    id: "oil-gas",
    code: "03",
    title: "Oil & Gas Services",
    shortSubtitle: "Bulk procurement, supply & PetroSwift",
    group: "Energy, Infrastructure & Assets",
    tagline: "Petroleum Supply, Bulk Fuel Procurement & Digital Logistics Tracking",
    summary:
      "Trusted energy subsidiary (Zi-Bems Oil Ltd, RC 1853071) providing commercial petroleum distribution, bulk procurement, and PetroSwift fleet tracking.",
    highlights: [
      "Petroleum Supply & Commercial Distribution",
      "Bulk Fuel Procurement & Fleet Logistics",
      "PetroSwift Digital Ordering & Tracking",
      "Station Inventory & Environmental Safety",
    ],
    overview: [
      "Zi-Bems Oil Ltd (RC 1853071, incorporated October 2021) supplies reliable petroleum products to commercial fleets, industrial facilities, filling stations, and private consumers across Nigeria.",
      "Combining physical energy logistics with software automation through the PetroSwift platform and filling-station management/leak-detection engineering, Zi-Bems gives buyers transparent pricing, digital account tracking, and dependable doorstep or depot fulfillment.",
    ],
    deliverables: [
      {
        title: "Commercial Bulk Fuel Procurement",
        description:
          "Scheduled AGO, PMS, and industrial fuel delivery agreements backed by strict volume and quality verification.",
      },
      {
        title: "PetroSwift Digital Fuel Ordering & Tracking",
        description:
          "Unified app experience allowing corporate accounts to place fuel orders, manage invoices, and monitor delivery status in real time.",
      },
      {
        title: "Retail Filling Station Automation & Leak Detection",
        description:
          "Pump monitoring, inventory reconciliation software, and underground tank leak detectors installed across retail stations.",
      },
      {
        title: "Safety Compliance & Energy Advisory",
        description:
          "Operational HSE guidance safeguarding fuel storage, transport logistics, and commercial energy continuity.",
      },
    ],
    idealFor: [
      "Logistics Fleets & Transport Companies",
      "Industrial Plants, Estates & Commercial Buildings",
      "Independent Filling Station Operators",
      "Hospitals, Campuses & Continuous-Power Sites",
    ],
    whyBems: [
      "Registered corporate entity (Zi-Bems Oil Ltd, RC 1853071) backed by BEMS GROUP's 20+ year operational pedigree",
      "Dedicated PetroSwift digital portal eliminating manual pricing opacity and delivery guesswork",
      "Integrated hardware + software station management and leak detection capabilities deployed since 2021",
    ],
    subsidiaryName: "Zi-Bems Oil Ltd",
    subsidiarySlug: "zi-bems-oil",
    previewImage: "/images/petroleum-depot.jpg",
  },
  {
    id: "tech-support",
    code: "04",
    title: "Technical Support & Hardware",
    shortSubtitle: "Telecoms, 1,000-mast grid & digital security",
    group: "Technology & Digital",
    tagline: "Tech Support · Tech Project & Tech Hardware+ Since 2004",
    summary:
      "Turnkey telecommunications, enterprise networking, biometric access control, facial-detection CCTV, and lifecycle hardware support since 2004.",
    highlights: [
      "Digital Security & Facial-Detection CCTV",
      "Enterprise LAN/WAN & Mast Backbone Rigging",
      "Biometric Access & Identification Centres",
      "Lifecycle Hardware Support & SLA Maintenance",
    ],
    overview: [
      "Operated by BEMS GROUP's founding entity Bems Network Ltd (RC 504,912, est. February 2004), our Technical Support & Hardware division has powered mission-critical networks and digital security infrastructure across Nigeria and Ghana for over two decades.",
      "From rigging a 1,000-mast high-speed internet network around Umuahia and delivering 100+ digital security installations to networking Okigwe Microfinance Bank, Saclux Industries, Customary Court of Appeal Umuahia, Gombe State Guest House, and Nigeria Labour Building Abuja, our field engineers combine precision installation with responsive ongoing SLA care.",
    ],
    deliverables: [
      {
        title: "Enterprise LAN, WAN & Wireless Mast Backbones",
        description:
          "Structured cabling, server rack engineering, banking networks, and multi-site microwave/broadband mast rigging.",
      },
      {
        title: "Digital Security, Hikvision CCTV & Facial Detection",
        description:
          "Remote surveillance systems, facial-detection cameras, and walk-through metal screening gates for high-security premises.",
      },
      {
        title: "Biometric Access Control & Personal Identification Centres",
        description:
          "Biometric door locks, hotel automation systems, and dedicated identity capture/verification centre deployments.",
      },
      {
        title: "E-Libraries, Smart Classrooms & Hardware SLAs",
        description:
          "Turnkey digital libraries (MOUAU, Abia State), university smart classrooms (Gregory University), and proactive hardware maintenance.",
      },
    ],
    idealFor: [
      "Microfinance Banks, Courts & Government Secretariats",
      "Manufacturing Plants & Commercial Warehouses",
      "Universities, Pharmacies & Hospitality Chains",
      "Private Estates & NGOs Requiring High-Availability Security",
    ],
    whyBems: [
      "Over 100 digital security systems deployed across Nigeria & Ghana and 1,000 internet masts rigged",
      "Direct technology collaborations with Microsoft, Hikvision, Amazon, and international hardware vendors",
      "Founding engineering track record since 2004 trusted by NLC, USAID, MOUAU, Abia State, and Okigwe MFB",
    ],
    subsidiaryName: "Bems Network Ltd",
    subsidiarySlug: "bems-network",
    previewImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=85",
  },
  {
    id: "podcast",
    code: "05",
    title: "Podcast Studio Services",
    shortSubtitle: "Audio/visual production & sound engineering",
    group: "Commerce, Media & Lifestyle",
    tagline: "Audio/Visual Production, Podcasting & Broadcast Sound Engineering",
    summary:
      "Broadcast-ready audio/visual recording, podcast production, mixing, mastering, and brand storytelling via Studio Arella.",
    highlights: [
      "Podcast & Audio/Visual Recording",
      "Sound Engineering, Mixing & Mastering",
      "Creative Content & Voice-Over Production",
      "Music Composition & Series Distribution",
    ],
    overview: [
      "Studio Arella (studioarella.com) is BEMS GROUP's creative media and sound engineering house, purpose-built for podcasters, corporate executives, musicians, educators, and brands seeking broadcast-caliber audio and visual production.",
      "Equipped with acoustically treated rooms, studio microphones, digital mixing consoles, and dedicated sound engineers, Studio Arella manages the entire production pipeline—from concept scripting and multi-track recording through noise cleanup, mastering, and multi-platform podcast syndication.",
    ],
    deliverables: [
      {
        title: "Full-Service Podcast & Audio/Visual Recording",
        description:
          "Turnkey multi-mic acoustic studio sessions for interviews, panels, branded shows, and video podcasts.",
      },
      {
        title: "Precision Editing, Mixing & Mastering",
        description:
          "Dialogue clarity optimization, loudness normalization, and rich mastering ready for Spotify, Apple Podcasts, and YouTube.",
      },
      {
        title: "Corporate Voice-Over & Documentary Narration",
        description:
          "Clean commercial voice production for brand films, e-learning courses, IVR prompts, and institutional campaigns.",
      },
      {
        title: "Original Music Composition & Sonic Branding",
        description:
          "Bespoke podcast intros, sonic logos, and original instrumental arrangements engineered in-house.",
      },
    ],
    idealFor: [
      "Creators, Podcasters & Thought Leaders",
      "Corporate Brands & Communications Teams",
      "EdTech & Course Producers Recording Curricula",
      "Recording Artists & Media Agencies",
    ],
    whyBems: [
      "Turnkey studio environment backed by experienced sound engineers and creative producers",
      "Combines audio engineering excellence with visual content workflows under one roof",
      "Transparent session booking and full-series production packages at studioarella.com",
    ],
    subsidiaryName: "Studio Arella",
    subsidiarySlug: "studio-arella",
    previewImage:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=85",
  },
  {
    id: "agriculture",
    code: "06",
    title: "Agricultural Services",
    shortSubtitle: "Agro-processing & sustainable farming",
    group: "Energy, Infrastructure & Assets",
    tagline: "...the land is the Lord's — Sustainable Farming, Agro-Processing & Food Security",
    summary:
      "Modern precision crop cultivation, agro-processing, humane livestock production, farm development, and reliable agribusiness supply chains.",
    highlights: [
      "Crop Production & Precision Irrigation",
      "Agro-Processing & Supply Chain Distribution",
      "Humane Livestock & Poultry Management",
      "Crop Genetics, Soil Health & Agri-R&D",
    ],
    overview: [
      "Bems Farms (bemsfarms.com) advances food security and modern commercial agriculture by uniting proven indigenous cultivation expertise with eco-conscious soil management, precision irrigation, and agro-processing.",
      "Recipient of the Farmer's Innovative Award, Bems Farms supports retail, institutional, and wholesale agribusiness partners with consistent fresh crop yields, safety-verified livestock produce, renewable farm operations, and ongoing soil fertility and pest-control research.",
    ],
    deliverables: [
      {
        title: "Precision Multi-Crop Production & Farm Setup",
        description:
          "Structured cultivation of staple and cash crops utilizing soil testing, crop rotation, and efficient irrigation.",
      },
      {
        title: "Agro-Processing & Wholesale Distribution",
        description:
          "Post-harvest value addition, grading, packaging, and reliable farm-to-market supply agreements for distributors.",
      },
      {
        title: "Quality-Controlled Livestock Operations",
        description:
          "Humane animal husbandry practices focused on feed integrity, biosecurity, and healthy traceable livestock supply.",
      },
      {
        title: "Agribusiness Consultancy & R&D Support",
        description:
          "Advisory on soil preservation, natural pest control, mechanization planning, and sustainable farm yield optimization.",
      },
    ],
    idealFor: [
      "Food Distributors, Processors & Retailers",
      "Institutional Buyers & Hospitality Groups",
      "Agricultural Investors Launching Commercial Farms",
      "Cooperative Farming & Food Security Initiatives",
    ],
    whyBems: [
      "Recognized with the Farmer's Innovative Award for agricultural innovation and community contribution",
      "Rooted near agricultural research ecosystems in Abia State with practical multi-crop field operations",
      "Integrated supply chain coordination connecting farm production directly with Swift Logistics distribution",
    ],
    subsidiaryName: "Bems Farms",
    subsidiarySlug: "bems-farms",
    previewImage: "/images/farm-cassava-maize.jpg",
  },
  {
    id: "construction",
    code: "07",
    title: "Construction & Infrastructure",
    shortSubtitle: "Design & build, civil works & solar boreholes",
    group: "Energy, Infrastructure & Assets",
    tagline: "Design & Build Construction, Water Systems & Facility Management",
    summary:
      "Complete 'design and build' civil and building engineering, architectural planning approvals, renovations, facility management, and solar boreholes.",
    highlights: [
      "Turnkey 'Design & Build' Contracts",
      "Architectural Design & Statutory Approvals",
      "Solar-Powered Borehole Drilling & Water Systems",
      "Building Maintenance & Facility Management",
    ],
    overview: [
      "BemsStraz Construction Ltd delivers complete end-to-end 'design and build' contracts—taking clients seamlessly from architectural design and regulatory planning approvals through structural construction, renovation, and ongoing facility management.",
      "Working alongside Zi-Bems / Bems Network water infrastructure teams, our engineers also specialize in solar-powered community boreholes, municipal solar streetlighting, residential estates, commercial complexes, roadways, and civil public infrastructure—proven on projects for USAID, WADA, and private developers across Abia, Akwa Ibom, Anambra, and Abuja.",
    ],
    deliverables: [
      {
        title: "Complete 'Design & Build' Contracting",
        description:
          "Single-point accountability combining architectural concept design, statutory approvals, procurement, and build execution.",
      },
      {
        title: "Solar-Powered Boreholes & Water Management",
        description:
          "Deep borehole drilling, elevated water storage towers, and off-grid solar pumping stations built for long-term reliability.",
      },
      {
        title: "Commercial, Residential & Civil Works",
        description:
          "Multi-storey buildings, gated housing estates, structural concrete frames, drainage, and access roadways.",
      },
      {
        title: "Renovations & Lifecycle Facility Management",
        description:
          "Structural remodeling of existing properties and proactive post-handover building maintenance.",
      },
    ],
    idealFor: [
      "Public-Sector Agencies & Development NGOs (USAID, WADA)",
      "Commercial Property Developers & Estate Investors",
      "Universities, Hospitals & Corporate Campuses",
      "Private Homeowners Building Turnkey Residences",
    ],
    whyBems: [
      "Unified 'design and build' delivery streamlines timelines and reduces cost overruns",
      "Verified water & clean infrastructure track record including WADA/USAID solar boreholes and regional solar streetlighting",
      "Back-to-back structural engineering and post-completion facility care under one roof",
    ],
    subsidiaryName: "BemsStraz Construction Ltd",
    subsidiarySlug: "bemsstraz-construction",
    previewImage: "/images/construction-site.jpg",
  },
  {
    id: "ict-hub",
    code: "08",
    title: "ICT Hub & Networking",
    shortSubtitle: "Innovation labs & enterprise tech sourcing",
    group: "Technology & Digital",
    tagline: "Digital Workspace, Incubation & International Tech Sourcing",
    summary:
      "Innovation hub resources, workspace connectivity, institutional technology workshops, and international IT equipment sourcing.",
    highlights: [
      "Innovation & Co-Working Tech Spaces",
      "Startup Incubation & Ecosystem Events",
      "International Hardware Sourcing & Procurement",
      "Enterprise IT Infrastructure Provisioning",
    ],
    overview: [
      "The ICT Hub serves as both a collaborative technology centre and an international hardware procurement hub inside BEMS GROUP—connecting startups, developers, schools, and enterprise offices with reliable workspaces, technical resources, and verified IT hardware.",
      "Anchored by BEMS GROUP's founding memberships in the Abia Technology & Innovation Network (ATIN) and ISN Hubs, the ICT Hub fosters community innovation while supplying institutional procurement bids at competitive international pricing.",
    ],
    deliverables: [
      {
        title: "Collaborative ICT Workspace & Connectivity",
        description:
          "Equipped work desks, high-speed internet access, and technical facilities designed for developers, founders, and training cohorts.",
      },
      {
        title: "Enterprise Hardware & Institutional Sourcing",
        description:
          "Vendor-direct international procurement of workstations, networking gear, and classroom equipment tailored to client specs.",
      },
      {
        title: "Hardware Setup & Configuration Support",
        description:
          "Out-of-the-box system imaging, network deployment guidance, and ongoing performance optimization.",
      },
      {
        title: "Tech Ecosystem Incubation & Workshops",
        description:
          "Ecosystem meetups, hackathons, and entrepreneurship clinics leveraging ISN Hubs and ATIN partnerships.",
      },
    ],
    idealFor: [
      "Tech Founders, Freelancers & Remote Engineering Teams",
      "NGOs & Development Programs Equipping Labs",
      "Government Secretariats, Judicial Offices & Schools",
      "SMEs Standardizing Office Workstations",
    ],
    whyBems: [
      "Founding member of ATIN (Abia Technology & Innovation Network) and active member of ISN Hubs",
      "Direct experience equipping institutions such as the Customary Court of Appeal Umuahia, Saclux Industries, and university libraries",
      "Combined workspace + procurement + Bems Network technical maintenance under one group",
    ],
    subsidiaryName: "The ICT Hub",
    subsidiarySlug: "the-ict-hub",
    previewImage:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=85",
  },
  {
    id: "fashion",
    code: "09",
    title: "Fashion, Beauty & Rentals",
    shortSubtitle: "Bespoke styling, weddings & décor",
    group: "Commerce, Media & Lifestyle",
    tagline: "Your One-Stop Destination for Beauty, Bridal Styling & Events",
    summary:
      "Curated fashion consultation, beauty artistry, luxury bridal wear rentals, and full-scale wedding and corporate event coordination via GraciaFab.",
    highlights: [
      "Fashion Design & Wardrobe Consultation",
      "Bridal Artistry & Personal Beauty Care",
      "Wedding Gowns & Event Equipment Rentals",
      "Bespoke Venue Décor & Event Coordination",
    ],
    overview: [
      "GraciaFab (graciafab.com) is BEMS GROUP's luxury lifestyle, fashion, and celebrations subsidiary—designed to make weddings, milestone ceremonies, and executive corporate events seamless and unforgettable.",
      "From bespoke wardrobe styling and bridal makeup artistry to luxury gown rentals and full venue transformation, GraciaFab unites creative craftsmanship with disciplined event coordination so clients can focus completely on their celebration.",
    ],
    deliverables: [
      {
        title: "Luxury Bridal Styling & Gown Rentals",
        description:
          "Curated bridal collections, traditional & formal ensembles, and tailored fitting consultations.",
      },
      {
        title: "Editorial & Occasion Makeup Artistry",
        description:
          "Long-wear bridal, red-carpet, and studio beauty styling personalized for every skin tone and theme.",
      },
      {
        title: "Full-Scale Wedding & Corporate Event Coordination",
        description:
          "Timeline planning, vendor management, and on-site logistics execution ensuring stress-free milestone occasions.",
      },
      {
        title: "Custom Apparel & Venue Décor Packages",
        description:
          "Bespoke outfits paired with floral styling, lighting, and refined event décor installations.",
      },
    ],
    idealFor: [
      "Brides, Grooms & Wedding Families",
      "Corporate Galas, Conferences & Award Ceremonies",
      "Executives Seeking Bespoke Wardrobe Consultation",
      "Celebrants Requiring Turnkey Rentals & Décor",
    ],
    whyBems: [
      "Single-source coordination covering styling, beauty, rentals, and venue ambiance together",
      "Dedicated online consultations and curated packages at graciafab.com",
      "Backed by BEMS GROUP's reliability, scheduling discipline, and event-tech tools",
    ],
    subsidiaryName: "GraciaFab",
    subsidiarySlug: "graciafab",
    previewImage: "/images/graciafab-bridal.jpg",
  },
  {
    id: "logistics",
    code: "10",
    title: "Logistics & Trading",
    shortSubtitle: "Freight, warehousing & distribution",
    group: "Commerce, Media & Lifestyle",
    tagline: "Redefining Logistics, Freight Forwarding & Supply Chain Efficiency",
    summary:
      "Fast, cost-effective cargo freight, managed warehousing, inventory optimization, and dependable last-mile delivery via Swift Logistics Inc.",
    highlights: [
      "Local & International Freight Forwarding",
      "Managed Warehousing & Regional Distribution",
      "Inventory & Supply Chain Optimization",
      "Scheduled Last-Mile Fulfillment",
    ],
    overview: [
      "Swift Logistics Inc. coordinates reliable transportation, warehousing, inventory handling, and cross-border freight forwarding for enterprises, agricultural distributors, retailers, and individual shippers.",
      "Combining disciplined route scheduling with digital dispatch visibility and global freight partnerships, Swift Logistics reduces transit delays, protects cargo integrity, and helps businesses lower distribution overhead.",
    ],
    deliverables: [
      {
        title: "Domestic & International Freight Forwarding",
        description:
          "Coordinated air, sea, and road cargo transit with customs-ready documentation and route tracking.",
      },
      {
        title: "Managed Warehousing & Fulfillment Centres",
        description:
          "Secure regional storage, inventory control, order picking, and scheduled B2B stock replenishment.",
      },
      {
        title: "Commercial Last-Mile Delivery Networks",
        description:
          "Dependable doorstep and multi-branch delivery solutions built for retail chains and e-commerce merchants.",
      },
      {
        title: "Supply Chain & Procurement Logistics",
        description:
          "End-to-end movement of agricultural produce, construction materials, IT hardware, and energy equipment.",
      },
    ],
    idealFor: [
      "Manufacturers, Distributors & Agro-Processors",
      "E-Commerce & Multi-Branch Retail Businesses",
      "Project Contractors Moving Heavy Equipment",
      "Individuals Shipping Parcels & Commercial Goods",
    ],
    whyBems: [
      "Directly integrated into BEMS GROUP's agribusiness, construction, and ICT procurement supply chains",
      "Flexible B2B contract logistics and transparent on-demand shipping schedules",
      "Presence spanning key commercial hubs across Abuja, Umuahia, Okigwe, and Accra",
    ],
    subsidiaryName: "Swift Logistics Inc.",
    subsidiarySlug: "swift-logistics",
    previewImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=85",
  },
  {
    id: "real-estate",
    code: "11",
    title: "Real Estate Services",
    shortSubtitle: "Development, advisory & valuation",
    group: "Energy, Infrastructure & Assets",
    tagline: "End-to-End Property Development & Asset Solutions",
    summary:
      "Master-planned residential and commercial property development, real estate consultancy, sales, leasing, valuation, and asset management.",
    highlights: [
      "Property Development & Investment",
      "Commercial & Residential Sales & Leasing",
      "Real Estate Advisory & Feasibility",
      "Property Management & Valuation",
    ],
    overview: [
      "Delivered through BemsStraz Construction Ltd, our Real Estate Services vertical spans the entire property lifecycle—from land feasibility, master planning, and structural development through sales, leasing, valuation, and long-term facility stewardship.",
      "Whether structuring commercial office complexes, residential estates with reliable civil utilities, or strategic property investments across Nigeria's urban growth corridors, we prioritize clear title governance and enduring asset appreciation.",
    ],
    deliverables: [
      {
        title: "Residential & Commercial Property Development",
        description:
          "Turnkey housing estates, duplex developments, and mixed-use commercial assets engineered for lasting value.",
      },
      {
        title: "Property Sales, Leasing & Brokerage",
        description:
          "Structured acquisition, tenant placement, and transparent commercial or residential lease administration.",
      },
      {
        title: "Real Estate Consultancy & Feasibility Studies",
        description:
          "Land evaluation, yield modeling, regulatory planning advisory, and capital structuring for investors.",
      },
      {
        title: "Post-Handover Asset & Estate Management",
        description:
          "Ongoing utilities coordination, tenant support, security infrastructure, and physical maintenance protecting asset ROI.",
      },
    ],
    idealFor: [
      "Institutional Real Estate Funds & Diaspora Investors",
      "Corporates Acquiring Regional Offices or Warehouses",
      "Public-Private Housing Authorities",
      "Families Investing in Secure Residential Estates",
    ],
    whyBems: [
      "Backed directly by BemsStraz's in-house architectural, civil construction, and borehole teams",
      "Deep operational footprint across Umuahia, Abuja, and fast-growing Nigerian commercial hubs",
      "Strict compliance, transparent documentation, and holistic post-handover property care",
    ],
    subsidiaryName: "BemsStraz Construction Ltd",
    subsidiarySlug: "bemsstraz-construction",
    previewImage: "/images/urban-apartments.jpg",
  },
  {
    id: "retail",
    code: "12",
    title: "Computer & Electronics Retail",
    shortSubtitle: "Enterprise hardware & installation",
    group: "Commerce, Media & Lifestyle",
    tagline: "One Stop Digital Store — Genuine Hardware & Expert Installation",
    summary:
      "Trusted retail and institutional supplies of laptops, desktops, servers, components, printers, and networking hardware backed by configuration & after-sales support.",
    highlights: [
      "Laptops, Workstations & Tablets",
      "Processors, Memory & SSD/HDD Storage",
      "Enterprise Printers & Networking Gear",
      "Setup Configuration & After-Sales Care",
    ],
    overview: [
      "As BEMS GROUP's 'One Stop Digital Store — Sales | Procurement | Supplies', The ICT Hub provides individuals, startups, schools, and large institutions direct access to genuine global computing and electronics brands at transparent pricing.",
      "Unlike box-only retailers, every purchase is backed by specialist compatibility advisory, workstation setup, networking integration with Bems Network engineers, and dependable post-purchase warranty and maintenance support.",
    ],
    deliverables: [
      {
        title: "Business Laptops, Desktops & Tablets",
        description:
          "Verified personal and enterprise workstations sourced directly from leading global hardware manufacturers.",
      },
      {
        title: "Core Components & Storage Upgrades",
        description:
          "Processors, motherboards, RAM, enterprise SSDs, power backups, and high-resolution monitors.",
      },
      {
        title: "Printers, Scanners & Office Networking Hardware",
        description:
          "Commercial multifunction printers, enterprise switches, routers, structured cabling, and access points.",
      },
      {
        title: "Turnkey Installation & Warranty Care",
        description:
          "OS deployment, office software configuration, hardware diagnostics, and after-sales maintenance support.",
      },
    ],
    idealFor: [
      "Corporate Offices & Microfinance Institutions",
      "Universities, Secondary Schools & Computer Labs",
      "Students, Software Developers & Creative Professionals",
      "Public Agencies Executing Bulk Hardware Procurement",
    ],
    whyBems: [
      "Proven bulk institutional supply track record (Customary Court of Appeal Umuahia, Saclux Industries, university labs)",
      "Technical backing from Bems Network Ltd engineers for seamless on-site deployment",
      "Authentic hardware warranties paired with responsive post-sale support",
    ],
    subsidiaryName: "The ICT Hub",
    subsidiarySlug: "the-ict-hub",
    previewImage:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=85",
  },
];

export function getServiceBySlug(slug: string): ServiceNavItem | undefined {
  return SERVICE_NAV_ITEMS.find((s) => s.id === slug);
}

export function getAllServiceSlugs(): string[] {
  return SERVICE_NAV_ITEMS.map((s) => s.id);
}
