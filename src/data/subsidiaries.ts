export interface FlagshipProduct {
  name: string;
  category: string;
  description: string;
  logo?: string;
  websiteUrl?: string;
  websiteLabel?: string;
}

export interface SubsidiaryServiceItem {
  title: string;
  description: string;
}

export type SubsidiarySector =
  | "Technology & ICT"
  | "GovTech & Public Revenue"
  | "Education & Training"
  | "Energy & Oil/Gas"
  | "Media & Audio"
  | "Agribusiness"
  | "Construction & Real Estate"
  | "Lifestyle & Events"
  | "Logistics & Supply Chain";

export type SubsidiaryIconType =
  | "text-bs"
  | "text-bi"
  | "text-zib"
  | "bolt"
  | "mic"
  | "sun"
  | "text-straz"
  | "text-ict"
  | "text-g"
  | "chevrons";

export interface Subsidiary {
  slug: string;
  name: string;
  shortName: string;
  badgeText: string;
  sector: SubsidiarySector;
  navSubtitle: string;
  tagline: string;
  summary: string;
  paragraphs: string[];
  capabilities: string[];
  servicesRendered: SubsidiaryServiceItem[];
  products: FlagshipProduct[];
  flagshipProducts?: FlagshipProduct[];
  colorClass: string;
  iconType: SubsidiaryIconType;
  logo?: string;
  logoOrientation?: "square" | "wide";
  websiteUrl?: string;
  websiteLabel?: string;
  heroImage: string;
  relatedServiceId: string;
  relatedServiceLabel: string;
}

export const SUBSIDIARY_SECTORS: SubsidiarySector[] = [
  "Technology & ICT",
  "GovTech & Public Revenue",
  "Education & Training",
  "Energy & Oil/Gas",
  "Media & Audio",
  "Agribusiness",
  "Construction & Real Estate",
  "Lifestyle & Events",
  "Logistics & Supply Chain",
];

const BEMSSOFT_PRODUCTS: FlagshipProduct[] = [
  {
    name: "EduClouds",
    category: "EdTech Platform",
    description:
      "Comprehensive Education Management Software streamlining academic operations, institutional administration, and modern learning workflows.",
    logo: "/logos/educlouds.png",
    websiteUrl: "https://educlouds.app",
    websiteLabel: "educlouds.app",
  },
  {
    name: "Event Ease",
    category: "Events & Ticketing",
    description: "End-to-end event planning, registration, and digital ticketing software.",
  },
  {
    name: "247 Security",
    category: "Safety & Monitoring",
    description: "Real-time security monitoring platform built for rapid situational awareness.",
  },
  {
    name: "BemsPay",
    category: "Fintech",
    description: "Reliable online payment gateway enabling seamless digital transactions.",
  },
  {
    name: "SalesPoint",
    category: "Retail & Commerce",
    description: "Comprehensive sales tracking and point-of-sale (POS) management suite.",
  },
  {
    name: "Omnipresent App",
    category: "Future of Work",
    description: "Remote work connectivity tool keeping distributed teams aligned and productive.",
  },
  {
    name: "Swift Workflow",
    category: "Process Automation",
    description:
      "Streamlined enterprise workflow automation and operational task orchestration engine.",
  },
  {
    name: "SchoolCloud",
    category: "EdTech Platform",
    description:
      "Integrated academic records, e-learning, and campus administrative suite.",
  },
];

const ZIBEMS_FLAGSHIP: FlagshipProduct[] = [
  {
    name: "PetroSwift",
    category: "Digital Energy Platform",
    description:
      "Seamless fuel and energy ordering app with flexible payment options, transparent pricing, account management, and live delivery tracking.",
  },
];

export const SUBSIDIARIES: Subsidiary[] = [
  {
    slug: "bemssoft-hub",
    name: "BemsSoft Hub Ltd",
    shortName: "BemsSoft",
    badgeText: "BS",
    sector: "Technology & ICT",
    navSubtitle: "Software, AI & Digital Platforms",
    tagline: "Evolve! Create!! Thrive!!! — Advanced Technology & Digital Innovation",
    summary:
      "Premier technology arm delivering custom software, web & mobile apps, AI, cloud solutions, and flagship digital platforms including EduClouds, Event Ease, and BemsPay.",
    paragraphs: [
      "BemsSoft Hub Limited is a premier technology company within BEMS GROUP, specializing in advanced technology solutions and digital innovation. Our expertise spans across custom software development, web and mobile app creation, business automation, and comprehensive IT consulting services. We are committed to helping organizations of all sizes leverage technology to streamline operations, enhance user experience, and drive digital transformation.",
      "At BemsSoft Hub, we integrate cutting-edge advancements in artificial intelligence, machine learning, cloud solutions, and data analytics to provide scalable and effective solutions. Our focus on innovation allows us to build tailored applications and platforms that address specific business challenges, enabling clients to achieve efficiency and remain competitive in a dynamic market.",
      "Our portfolio includes projects in fintech, education technology, security solutions, e-commerce platforms, and digital infrastructure, all crafted with the latest technologies to ensure reliability, security, and scalability. By fostering a culture of innovation and technical excellence, BemsSoft Hub Limited stands as a trusted partner in the digital evolution of businesses across industries.",
    ],
    capabilities: [
      "Custom Software Development",
      "Web & Mobile App Creation",
      "Business Automation & IT Consulting",
      "Artificial Intelligence & Machine Learning",
      "Cloud Solutions & Data Analytics",
      "Fintech, EdTech, Security & E-Commerce Platforms",
    ],
    servicesRendered: [
      {
        title: "Custom Software Development",
        description:
          "Bespoke enterprise applications engineered for reliability, security, and long-term business scalability.",
      },
      {
        title: "Web & Mobile App Creation",
        description:
          "Responsive web platforms and intuitive mobile apps tailored to elevate customer experience.",
      },
      {
        title: "Business Process Automation",
        description:
          "Intelligent workflow automation that eliminates bottlenecks and boosts operational efficiency.",
      },
      {
        title: "AI, Machine Learning & Analytics",
        description:
          "Data-driven intelligence and predictive automation solving complex organizational challenges.",
      },
      {
        title: "Cloud Solutions & Digital Infrastructure",
        description:
          "Resilient cloud architecture, migrations, and enterprise platform integrations.",
      },
      {
        title: "IT Consulting & Digital Transformation",
        description:
          "End-to-end technology advisory across fintech, security, commerce, and public institutions.",
      },
    ],
    products: BEMSSOFT_PRODUCTS,
    flagshipProducts: BEMSSOFT_PRODUCTS,
    colorClass: "from-slate-900 to-slate-800",
    iconType: "text-bs",
    logo: "/logos/bemssoft.png",
    logoOrientation: "wide",
    websiteUrl: "https://bemssoft.com",
    websiteLabel: "bemssoft.com",
    heroImage:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1400&q=85",
    relatedServiceId: "technology",
    relatedServiceLabel: "Technology Solutions",
  },
  {
    slug: "smartairs-gov",
    name: "SmartAIRS Gov Technologies Ltd",
    shortName: "SmartAIRS",
    badgeText: "SA",
    sector: "GovTech & Public Revenue",
    navSubtitle: "Digital Tax & IGR Systems",
    tagline: "Smart Tax & Revenue Management Systems — Powering State IGR Across Nigeria",
    summary:
      "GovTech subsidiary delivering digital Internally Generated Revenue (IGR) collection, optimization, and management via the SmartIRS platform across Nigerian states including Edo (Smarteirs), Abia (SmartAirs), and Imo (SmartIIRS).",
    paragraphs: [
      "SmartAIRS Gov Technologies Ltd is BEMS GROUP's dedicated GovTech and public revenue infrastructure subsidiary, eliminating revenue leakages caused by manual cash handling, paper receipts, and fragmented collection accounts for national and sub-national governments across Nigeria.",
      "Powered by the SmartIRS platform (www.smartairs.tax), SmartAIRS operates localized state revenue rails — including Smarteirs (live in Edo State), SmartAirs (built for the Abia State Internal Revenue Service), and SmartIIRS (deployed in Imo State) — serving over 1.1 million taxpayers and processing more than ₦180M+ in platform revenue since March 2024.",
      "Connecting Ministries, Departments, and Agencies (MDAs), commercial banks (Access Bank, Signature Bank), payment switches (Interswitch, Hydrogen, Blusalt), and taxpayers across web portals, mobile apps, USSD, POS terminals, and 10,000+ deployed NFC cards, SmartAIRS gives governments end-to-end fiscal visibility while making compliance effortless for citizens and businesses.",
    ],
    capabilities: [
      "State Internally Generated Revenue (IGR) Collection",
      "SmartIRS Portal, Mobile App & USSD Remittance",
      "POS Terminal & Wrapper SDK Banking Integrations",
      "SmartTrip Connect & NFC Tap-and-Pay Transit",
      "NIN/BVN Verification & Tax Clearance Certificates (TCC)",
      "MDA Revenue Reconciliation & TSA Integration",
    ],
    servicesRendered: [
      {
        title: "Digital State IGR Collection & Optimization",
        description:
          "Centralized B2G, B2C, and B2B revenue collection eliminating cash leakages and reconciling directly across MDAs and LGAs.",
      },
      {
        title: "Multi-Channel Tax Filing & Payment",
        description:
          "Accessible remittance for citizens and corporate entities across web portals, mobile apps, USSD, and authorized local agents.",
      },
      {
        title: "Payment Switch & Terminal Integration",
        description:
          "Certified integrations with Access Bank, Signature Bank terminals, Interswitch, Hydrogen, and Blusalt backed by the SmartIRS Wrapper SDK.",
      },
      {
        title: "Transport & Mobility Levy Automation",
        description:
          "SmartTrip Connect transit collection live in Edo State with 10,000+ NFC Tap-and-Pay cards deployed for daily bus and transport levies.",
      },
      {
        title: "Identity & Tax Clearance Verification",
        description:
          "Seamless NIN and BVN taxpayer onboarding alongside instant digital receipts and verifiable Tax Clearance Certificates (TCC).",
      },
      {
        title: "Municipal & Sector Levy Digitization",
        description:
          "Specialized billing and enforcement tools, including the EWAMAC waste management revenue system deployed in Imo State.",
      },
    ],
    products: [
      {
        name: "SmartIRS Core Platform",
        category: "GovTech Revenue OS",
        description:
          "Unified digital tax and IGR infrastructure powering state platforms including Smarteirs (Edo), SmartAirs (Abia), and SmartIIRS (Imo).",
        logo: "/logos/smartairs.png",
        websiteUrl: "https://www.smartairs.tax",
        websiteLabel: "www.smartairs.tax",
      },
      {
        name: "SmartIRS Terminal & Wrapper SDK",
        category: "POS & Banking Rail",
        description:
          "POS collection hardware and developer Wrapper SDK integrated with Signature Bank, Access Bank, Interswitch, Hydrogen, and Blusalt.",
      },
      {
        name: "SmartTrip Connect & NFC Cards",
        category: "Transport IGR",
        description:
          "Contactless NFC bus and transport levy collection system live in Edo State with 10,000+ cards deployed.",
      },
      {
        name: "EWAMAC Waste Revenue System",
        category: "Municipal Levies",
        description:
          "Digital waste management assessment, billing, and collection suite deployed in Imo State.",
      },
    ],
    flagshipProducts: [
      {
        name: "SmartIRS Core Platform",
        category: "GovTech Revenue OS",
        description:
          "Digital IGR collection, tax calculation, NIN/BVN verification, TCC issuance, and TSA reconciliation operating across Nigerian states.",
        logo: "/logos/smartairs.png",
        websiteUrl: "https://www.smartairs.tax",
        websiteLabel: "www.smartairs.tax",
      },
      {
        name: "SmartTrip Connect & NFC Cards",
        category: "Transport IGR",
        description:
          "Contactless transit levy collection operational in Edo State with 10,000+ NFC Tap-and-Pay cards deployed.",
      },
    ],
    colorClass: "from-emerald-950 to-slate-900",
    iconType: "text-bs",
    logo: "/logos/smartairs.png",
    logoOrientation: "wide",
    websiteUrl: "https://www.smartairs.tax",
    websiteLabel: "www.smartairs.tax",
    heroImage: "/project_smartairs.png",
    relatedServiceId: "technology",
    relatedServiceLabel: "Technology Solutions",
  },
  {
    slug: "bems-institute-of-technology",
    name: "Bems Institute of Technology",
    shortName: "Bems Institute",
    badgeText: "Bi",
    sector: "Education & Training",
    navSubtitle: "Tech Education & Vocational Studies",
    tagline: "Aspire! Learn!! Succeed!!! — Where Talent Meets Opportunity",
    summary:
      "The education and vocational training arm of BEMS GROUP equipping students and professionals with hands-on skills in IT, AI, blockchain, and data science.",
    paragraphs: [
      "Bems Institute of Technology is the education and training arm of BEMS GROUP, dedicated to advancing technical knowledge and developing a skilled workforce prepared for the demands of today's industries. Established to foster innovation and bridge the gap between academia and industry, the institute provides specialized training in information technology, engineering, digital skills, and emerging technologies such as artificial intelligence, blockchain, and data science.",
      "Our programs are crafted to equip students and professionals with practical, hands-on experience through state-of-the-art labs, industry-driven curricula, and real-world projects. With a team of seasoned educators and industry experts, Bems Institute of Technology is committed to delivering high-quality, globally competitive education that empowers learners to excel in their careers and contribute to technological advancements.",
      "In addition to our core programs, we offer certification courses, workshops, and corporate training for organizations seeking to enhance their team's technical skills. Through partnerships with industry leaders, we stay at the forefront of technological trends, ensuring our students gain skills that are relevant, future-ready, and aligned with global standards. Bems Institute of Technology is where talent meets opportunity, driving sustainable growth in the tech sector and beyond.",
    ],
    capabilities: [
      "Information Technology & Engineering Programs",
      "AI, Blockchain & Data Science Training",
      "State-of-the-Art Practical Labs",
      "Industry Certification Courses & Workshops",
      "Corporate Workforce Upskilling",
      "Real-World Project Curricula",
    ],
    servicesRendered: [
      {
        title: "Technical & Vocational Education",
        description:
          "Structured academic and vocational tracks bridging classroom theory with real industry demands.",
      },
      {
        title: "Hands-On Practical Lab Training",
        description:
          "Applied engineering and software projects delivered inside modern, well-equipped labs.",
      },
      {
        title: "Professional Certification Preparation",
        description:
          "Globally competitive certification programs aligned with international technology standards.",
      },
      {
        title: "Corporate Technical Training",
        description:
          "Customized upskilling workshops enabling enterprise teams to adopt modern tools and workflows.",
      },
      {
        title: "Emerging Tech Specializations",
        description:
          "Focused instruction in artificial intelligence, machine learning, blockchain, and data science.",
      },
      {
        title: "Industry Mentorship & Career Readiness",
        description:
          "Guidance from seasoned practitioners preparing graduates to excel in global tech roles.",
      },
    ],
    products: [
      {
        name: "Software Development & Coding Track",
        category: "Core Curriculum",
        description:
          "Comprehensive full-stack programming and software engineering program built around real-world projects.",
      },
      {
        name: "AI, Blockchain & Data Science Suite",
        category: "Emerging Tech",
        description:
          "Specialized tracks equipping learners with future-ready skills in AI, analytics, and decentralized systems.",
      },
      {
        name: "Network & Cybersecurity Certifications",
        category: "Professional Track",
        description:
          "Practical networking, security architecture, and defense certifications for modern IT teams.",
      },
      {
        name: "Corporate Upskilling & Project Management",
        category: "Enterprise Program",
        description:
          "Tailored executive workshops in project management, business analysis, and digital operations.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "text-bi",
    logo: "/logos/bems-institute.png",
    logoOrientation: "square",
    websiteUrl: "https://www.bemsinstitute.com",
    websiteLabel: "www.bemsinstitute.com",
    heroImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=85",
    relatedServiceId: "institute",
    relatedServiceLabel: "Institute of Technology",
  },
  {
    slug: "zi-bems-oil",
    name: "Zi-Bems Oil Ltd",
    shortName: "Zi-Bems Oil",
    badgeText: "ZIB",
    sector: "Energy & Oil/Gas",
    navSubtitle: "Oil, Gas & PetroSwift Platform",
    tagline: "Reliable, Technology-Driven Energy Solutions",
    summary:
      "Core oil and gas subsidiary delivering reliable individual and commercial energy supply, powered by the PetroSwift digital ordering and tracking platform.",
    paragraphs: [
      "Zi-Bems Oil & Gas Limited is a core subsidiary of BEMS GROUP, providing reliable, efficient, and technology-driven energy solutions across the oil and gas sector. With a focus on convenience, accessibility, and exceptional service quality, Zi-Bems stands out as a trusted provider committed to meeting diverse energy needs in today's rapidly evolving market.",
      "In line with our commitment to innovation, Zi-Bems Oil & Gas Limited has developed PetroSwift, an advanced digital platform that integrates seamlessly with our services. Through PetroSwift, clients and partners can access fuel and energy products with ease, benefiting from flexible payment options, transparent pricing, and reliable delivery tracking. This app brings unmatched convenience by allowing users to make orders, manage accounts, and receive support all in one intuitive interface.",
      "Our team is dedicated to maintaining high standards of quality and reliability at every step, from procurement and distribution to customer support. Zi-Bems Oil & Gas Limited is here to meet both individual and commercial energy requirements with efficiency, ensuring complete satisfaction in every transaction.",
    ],
    capabilities: [
      "Commercial & Individual Energy Supply",
      "Fuel Procurement & Distribution",
      "PetroSwift Digital Fuel Ordering",
      "Transparent Pricing & Flexible Payments",
      "Real-Time Delivery Tracking",
      "Dedicated Energy Account Support",
    ],
    servicesRendered: [
      {
        title: "Fuel Procurement & Distribution",
        description:
          "Dependable sourcing and timely delivery of quality petroleum and energy products.",
      },
      {
        title: "Commercial & Industrial Energy Supply",
        description:
          "Tailored fuel supply programs supporting commercial fleets, facilities, and enterprise sites.",
      },
      {
        title: "Exploration & Pipeline Support",
        description:
          "Operational support, pipeline installation maintenance, and oil & gas project logistics.",
      },
      {
        title: "Environmental & Safety Consulting",
        description:
          "Compliance-focused advisory prioritizing safety standards and responsible energy operations.",
      },
      {
        title: "Digital Account & Delivery Tracking",
        description:
          "Transparent order monitoring, billing clarity, and responsive customer support via PetroSwift.",
      },
      {
        title: "Oil & Gas Supply Chain Management",
        description:
          "End-to-end coordination ensuring uninterrupted energy availability across regions.",
      },
    ],
    products: [
      ...ZIBEMS_FLAGSHIP,
      {
        name: "Commercial Bulk Energy Supply",
        category: "Enterprise Energy",
        description:
          "Scheduled bulk petroleum and diesel supply agreements backed by strict quality assurance.",
      },
      {
        name: "On-Demand Individual Fuel Delivery",
        category: "Consumer Energy",
        description:
          "Convenient, transparent fuel ordering and direct delivery for residential and small-business needs.",
      },
    ],
    flagshipProducts: ZIBEMS_FLAGSHIP,
    colorClass: "from-slate-900 to-slate-800",
    iconType: "text-zib",
    logo: "/logos/zi-bems-oil.png",
    logoOrientation: "square",
    heroImage: "/project_petroswift.png",
    relatedServiceId: "oil-gas",
    relatedServiceLabel: "Oil & Gas Services",
  },
  {
    slug: "bems-network",
    name: "Bems Network Ltd",
    shortName: "Bems Network",
    badgeText: "BN",
    sector: "Technology & ICT",
    navSubtitle: "Telecoms, Digital Security & ICT Infrastructure",
    tagline: "Tech Support · Tech Project & Tech Hardware+ Since 2004",
    summary:
      "The founding pillar of BEMS GROUP (RC 504,912, est. 2004) delivering enterprise ICT infrastructure, 1,000-mast broadband connectivity, biometric access control, remote surveillance, personal identification centres, and solar engineering across Nigeria & Ghana.",
    paragraphs: [
      "Founded in February 2004 (RC 504,912), Bems Network Ltd is the original operating pillar of BEMS GROUP and one of Nigeria's leading integrated information, digital security, telecommunications, and hardware engineering firms—also incubating BemsSoft Hub's earliest software deployments prior to BemsSoft's formal 2023 registration.",
      "Operating across Digital Security, Internet Service Provision, ICT Infrastructure, Access Control, Personal Identification Centres, and Solar Power Systems, our engineering teams have delivered the MOUAU (2016) and Abia State (2018) E-Libraries, Gregory University smart classrooms, Gombe State Guest House computerization, Saclux Industries and Okigwe Microfinance Bank networking, and Customary Court of Appeal Umuahia deployments.",
      "Our field track record spans rigging a 1,000-mast high-speed internet backbone around Umuahia and environs (2019), over 100 digital security and facial-detection surveillance installations across Nigeria and Ghana (including Nigeria Labour Building Abuja, Grace & Mercy Pharmacy, and Major General N. Ijomah Foundation), biometric hotel management and filling-station leak detection systems, and USAID/WADA solar-powered boreholes and streetlights across Abuja, Abia, Anambra, and Akwa Ibom.",
    ],
    capabilities: [
      "Digital Security & Facial-Detection CCTV",
      "1,000-Mast Telecom & Broadband Infrastructure",
      "E-Libraries & University Smart Classrooms",
      "Biometric Access Control & Personal Identification Centres",
      "Enterprise Networking (Banking, Legal & Industrial)",
      "Solar Boreholes, Streetlights & Hardware Support",
    ],
    servicesRendered: [
      {
        title: "Digital Security & Remote Surveillance",
        description:
          "Over 100 security deployments across Nigeria & Ghana including CCTV, facial-detection cameras, and walk-through metal detection screening.",
      },
      {
        title: "High-Speed Internet & Mast Infrastructure",
        description:
          "Turnkey wireless rigging—proven across 1,000-mast regional connectivity networks—and institutional LAN/WAN deployments.",
      },
      {
        title: "Biometric Access & Identification Centres",
        description:
          "Biometric door access control, hotel management automation, and personal identification centre hardware setups.",
      },
      {
        title: "E-Libraries & Smart Academic Labs",
        description:
          "Full-stack e-library and smart classroom installations delivered for MOUAU Umudike, Abia State Government, and Gregory University.",
      },
      {
        title: "Solar Water & Municipal Streetlight Systems",
        description:
          "Solar-powered borehole deployments (for WADA & USAID across Abia and Akwa Ibom) and solar streetlighting in Abuja, Abia, and Anambra.",
      },
      {
        title: "Industrial Automation & SLA Maintenance",
        description:
          "Automated filling-station management and leak detection alongside ongoing enterprise IT hardware maintenance (Customary Court of Appeal, Okigwe MFB, Saclux).",
      },
    ],
    products: [
      {
        name: "BemsNet Broadband & Mast Grid",
        category: "Telecommunications",
        description:
          "High-speed regional wireless and enterprise fiber/LAN infrastructure proven across 1,000+ rigged masts.",
      },
      {
        name: "Digital Security & Biometric Suite",
        category: "Security & Access Control",
        description:
          "Facial-detection CCTV, walk-through screening, biometric door locks, and hotel/institutional management software.",
      },
      {
        name: "Institutional E-Library & Smart Classrooms",
        category: "EdTech Infrastructure",
        description:
          "Turnkey digital library computing labs and interactive university classrooms for public and private institutions.",
      },
      {
        name: "Filling Station Leak & Solar Control",
        category: "Industrial & Clean Energy",
        description:
          "Filling-station management and fuel leak detection software alongside solar borehole and municipal streetlighting packages.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "bolt",
    logo: "/logos/bems-network.png",
    logoOrientation: "square",
    heroImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=85",
    relatedServiceId: "tech-support",
    relatedServiceLabel: "Technical Support & Hardware",
  },
  {
    slug: "studio-arella",
    name: "Studio Arella",
    shortName: "Studio Arella",
    badgeText: "SA",
    sector: "Media & Audio",
    navSubtitle: "Podcast & Audio Production",
    tagline: "Cutting-Edge Podcast Production & Sound Engineering",
    summary:
      "State-of-the-art podcast and audio studio offering end-to-end recording, sound engineering, editing, mixing, and distribution for creators and brands.",
    paragraphs: [
      "Studio Arella is a cutting-edge podcast production studio under BEMS GROUP, dedicated to high-quality audio production and creative content creation. Specializing in both podcasting and sound engineering, Studio Arella offers a professional environment with advanced recording equipment and expert technical support, ensuring exceptional audio quality for every project.",
      "Our studio provides a seamless experience for individuals, brands, and businesses looking to share their stories, insights, and messages with the world. Whether you're an established podcaster or launching your first series, Studio Arella's services cover recording, editing, mixing, and distribution, tailored to help you connect authentically with your audience and create impactful audio content.",
    ],
    capabilities: [
      "Professional Podcast Recording",
      "Sound Engineering & Audio Editing",
      "Broadcast-Grade Mixing & Mastering",
      "Series Launch & Distribution Support",
      "Brand Storytelling & Voice-Over Production",
      "Dedicated Studio Technical Assistance",
    ],
    servicesRendered: [
      {
        title: "Audio Recording & Studio Sessions",
        description:
          "Acoustically treated recording environments equipped with broadcast-grade microphones and consoles.",
      },
      {
        title: "Sound Engineering & Editing",
        description:
          "Precision dialogue cleanup, pacing, noise reduction, and narrative audio post-production.",
      },
      {
        title: "Mixing & Mastering",
        description:
          "Consistent broadcast loudness and rich tonal clarity ready for every streaming platform.",
      },
      {
        title: "Podcast Series Launch & Distribution",
        description:
          "End-to-end publishing setup, show packaging, and multi-platform distribution guidance.",
      },
      {
        title: "Voice-Over & Brand Storytelling",
        description:
          "Commercial voice-overs, corporate audio narratives, and branded podcast programming.",
      },
      {
        title: "Music Composition & Arrangement",
        description:
          "Custom intros, sonic signatures, and original sound design crafted for artists and brands.",
      },
    ],
    products: [
      {
        name: "Full-Series Podcast Production",
        category: "Podcasting",
        description:
          "Turnkey episode recording, post-production editing, mixing, and distribution management.",
      },
      {
        name: "Professional Studio Recording Packages",
        category: "Studio Access",
        description:
          "Flexible studio booking tiers with advanced recording gear and an on-site sound engineer.",
      },
      {
        name: "Audio Mixing & Mastering Suite",
        category: "Post-Production",
        description:
          "Studio-grade mixing and mastering for podcasts, music tracks, and commercial audio.",
      },
      {
        name: "Voice-Over & Sonic Branding Packs",
        category: "Brand Media",
        description:
          "Bespoke voice-over production, podcast intro themes, and corporate audio storytelling.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "mic",
    logo: "/logos/studio-arella.png",
    logoOrientation: "square",
    websiteUrl: "https://studioarella.com",
    websiteLabel: "studioarella.com",
    heroImage:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1400&q=85",
    relatedServiceId: "podcast",
    relatedServiceLabel: "Podcast Studio",
  },
  {
    slug: "bems-farms",
    name: "Bems Farms",
    shortName: "Bems Farms",
    badgeText: "BF",
    sector: "Agribusiness",
    navSubtitle: "Sustainable Farming & Agri-R&D",
    tagline: "Modern Sustainable Agriculture & Food Security",
    summary:
      "Modern agricultural venture advancing food security through precision crop production, humane livestock farming, eco-friendly practices, and agri-R&D.",
    paragraphs: [
      "Bems Farms, a subsidiary of the BEMS GROUP, is a modern agricultural venture dedicated to enhancing food security, promoting sustainable farming practices, and delivering high-quality agricultural products. Through a blend of innovation and traditional agricultural expertise, Bems Farms serves both local and international markets, advancing the agricultural industry with a strong focus on sustainability.",
      "Bems Farms specializes in crop production by cultivating a diverse range of crops using advanced farming techniques, including precision irrigation, soil management, and organic practices that maximize yield while preserving soil health. Additionally, livestock farming at Bems Farms ensures the highest standards of quality and safety, with animals raised in humane and optimal conditions to support a range of healthy livestock products.",
      "Through agribusiness partnerships, Bems Farms connects with retailers, distributors, and consumers, providing fresh, top-quality products and establishing reliable supply chains across the industry. Sustainable practices are core to Bems Farms, as we implement eco-friendly methods like crop rotation, waste reduction, and renewable energy sources to minimize our ecological footprint while promoting environmental preservation.",
      "We invest significantly in research and development, focusing on advancements in crop genetics, soil health, and pest control. This commitment to innovation positions Bems Farms as a leader in agricultural efficiency and resilience.",
    ],
    capabilities: [
      "Precision Irrigation & Crop Production",
      "Humane, Quality-Controlled Livestock Farming",
      "Agribusiness Supply Chain Partnerships",
      "Crop Rotation, Waste Reduction & Renewables",
      "Crop Genetics, Soil Health & Pest R&D",
      "Local & International Market Supply",
    ],
    servicesRendered: [
      {
        title: "Farm Setup & Crop Planning",
        description:
          "Strategic farm layout, soil evaluation, and seasonal crop cycles designed for resilient yield.",
      },
      {
        title: "Precision Irrigation & AgTech Mechanization",
        description:
          "Modern water-efficient irrigation and mechanized farming systems boosting output.",
      },
      {
        title: "Sustainable & Organic Farming Practices",
        description:
          "Eco-conscious crop rotation, waste reduction, and renewable-powered farm operations.",
      },
      {
        title: "Humane Livestock Management",
        description:
          "High-safety animal husbandry producing healthy, traceable livestock products.",
      },
      {
        title: "Agribusiness Supply Chain Partnerships",
        description:
          "Reliable farm-to-market distribution connecting directly with retailers and wholesale buyers.",
      },
      {
        title: "Agricultural R&D & Training",
        description:
          "Ongoing research in crop genetics, soil fertility, and pest control plus agribusiness support.",
      },
    ],
    products: [
      {
        name: "Fresh Precision-Grown Crops",
        category: "Crop Produce",
        description:
          "Diverse, sustainably cultivated produce grown using organic soil management and precision irrigation.",
      },
      {
        name: "Quality-Controlled Livestock Produce",
        category: "Livestock",
        description:
          "Healthy, safety-verified livestock products raised under humane and optimal farm conditions.",
      },
      {
        name: "Wholesale Agribusiness Supply Packs",
        category: "Distribution",
        description:
          "Dependable bulk fresh produce supply tailored for retailers, distributors, and export markets.",
      },
      {
        name: "Soil Health & Agri-Tech R&D Solutions",
        category: "Innovation",
        description:
          "Research-backed insights in crop genetics, sustainable soil preservation, and natural pest control.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "sun",
    logo: "/logos/bems-farms.png",
    logoOrientation: "wide",
    websiteUrl: "https://bemsfarms.com",
    websiteLabel: "bemsfarms.com",
    heroImage: "/project_farms.png",
    relatedServiceId: "agriculture",
    relatedServiceLabel: "Agricultural Services",
  },
  {
    slug: "bemsstraz-construction",
    name: "BemsStraz Construction Ltd",
    shortName: "BemsStraz",
    badgeText: "BSC",
    sector: "Construction & Real Estate",
    navSubtitle: "Civil Engineering & Real Estate",
    tagline: "Transforming Landscapes with Quality, Safety & Precision",
    summary:
      "Full-service construction and real estate company delivering modern commercial and residential buildings, large-scale civil engineering, and renovations.",
    paragraphs: [
      "BemsStraz Construction Ltd, a core subsidiary of BEMS GROUP, is a full-service construction and real estate company that specializes in delivering high-quality infrastructure, building projects, and innovative construction solutions across various sectors. Established on a foundation of excellence, integrity, and precision, BemsStraz Construction is committed to transforming landscapes, creating sustainable structures, and enhancing communities.",
      "BemsStraz excels in constructing modern, sustainable commercial and residential buildings tailored to clients' visions. From design to final construction, we ensure every project meets the highest standards of quality, safety, and functionality, providing clients with spaces that combine aesthetic appeal with structural integrity. Our expertise extends to large-scale civil engineering projects, including roadways, bridges, and public infrastructure. BemsStraz Construction partners with government and private sector clients to deliver projects that serve communities, improve connectivity, and contribute to economic growth.",
      "BemsStraz offers end-to-end project management and consultancy services, from the initial planning stages through to execution and completion. Our team ensures that projects are completed on time, within budget, and to the client's exact specifications, leveraging our extensive industry knowledge to optimize efficiency and quality.",
      "We specialize in transformative renovation and remodeling services for commercial and residential properties, breathing new life into existing structures while preserving their functional and aesthetic integrity.",
    ],
    capabilities: [
      "Sustainable Commercial & Residential Buildings",
      "Roadways, Bridges & Civil Engineering",
      "Government & Private Public Infrastructure",
      "End-to-End Project Management & Consultancy",
      "Structural Integrity & Safety Compliance",
      "Commercial & Residential Renovation",
    ],
    servicesRendered: [
      {
        title: "Residential & Commercial Construction",
        description:
          "Design-to-completion delivery of durable, aesthetically refined buildings tailored to client specs.",
      },
      {
        title: "Civil Engineering & Public Infrastructure",
        description:
          "Large-scale roadways, bridges, and community infrastructure executed with public and private partners.",
      },
      {
        title: "Green Building & Eco-Friendly Solutions",
        description:
          "Sustainable construction techniques engineered to lower environmental impact and lifecycle costs.",
      },
      {
        title: "Project Management & Site Supervision",
        description:
          "Disciplined planning, cost control, and on-site quality assurance keeping projects on schedule.",
      },
      {
        title: "Renovation & Property Remodeling",
        description:
          "Transformative upgrades that modernize existing structures while honoring structural integrity.",
      },
      {
        title: "Real Estate Development & Advisory",
        description:
          "Property investment planning, sales, leasing, valuation, and ongoing asset management.",
      },
    ],
    products: [
      {
        name: "Turnkey Commercial Developments",
        category: "Commercial Real Estate",
        description:
          "Modern office complexes, mixed-use facilities, and purpose-built institutional spaces.",
      },
      {
        name: "Sustainable Residential Estates",
        category: "Housing",
        description:
          "Eco-conscious urban housing and master-planned residential communities built to last.",
      },
      {
        name: "Civil Roadways & Bridge Infrastructure",
        category: "Civil Engineering",
        description:
          "Heavy civil engineering works enhancing regional connectivity and economic growth.",
      },
      {
        name: "Structural Renovation & Remodeling",
        category: "Modernization",
        description:
          "Comprehensive architectural and structural revitalization for residential and commercial assets.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "text-straz",
    logo: "/logos/bemsstraz.png",
    logoOrientation: "wide",
    heroImage: "/project_housing.png",
    relatedServiceId: "construction",
    relatedServiceLabel: "Construction & Infrastructure",
  },
  {
    slug: "the-ict-hub",
    name: "The ICT Hub",
    shortName: "ICThub",
    badgeText: "ICT",
    sector: "Technology & ICT",
    navSubtitle: "Sales, Procurement & Digital Store",
    tagline: "One Stop Digital Store — Sales, Procurement & Supplies",
    summary:
      "Dedicated technology retail and procurement center supplying trusted laptops, tablets, computer components, networking equipment, and full setup and after-sales care.",
    paragraphs: [
      "ICT Hub is a dedicated center within BEMS GROUP focused on the sales of high-quality computer accessories and tech peripherals. We provide a wide range of technology products, including laptops, tablets, computer components, networking equipment, and essential accessories like keyboards, mice, and storage devices. Our commitment is to meet the evolving tech needs of both individuals and businesses, offering trusted brands and ensuring superior quality, reliable service, and competitive pricing.",
      "At ICT Hub, we prioritize customer satisfaction and after-sales support, making it easy for clients to find the right products for both personal and professional use. From setup guidance to maintenance tips, ICT Hub offers a full-service experience to help clients leverage technology for efficiency and productivity.",
    ],
    capabilities: [
      "Laptops, Tablets & Workstations",
      "Computer Components & Storage Devices",
      "Networking Equipment & Accessories",
      "Enterprise IT Procurement & Supplies",
      "Product Setup Guidance & Configuration",
      "Dedicated After-Sales Support",
    ],
    servicesRendered: [
      {
        title: "Personal & Corporate Tech Retail",
        description:
          "Curated access to trusted global computing brands at competitive, transparent pricing.",
      },
      {
        title: "Enterprise Procurement & Bulk Supplies",
        description:
          "Streamlined hardware sourcing and institutional tech procurement for offices and schools.",
      },
      {
        title: "Expert Device Installation & Setup",
        description:
          "Professional system configuration optimizing every workstation and gadget out of the box.",
      },
      {
        title: "After-Sales Support & Maintenance Tips",
        description:
          "Dependable post-purchase assistance keeping client equipment performing reliably.",
      },
      {
        title: "Workspace & Innovation Access",
        description:
          "Collaborative ICT environment supporting startups, workshops, and digital productivity.",
      },
      {
        title: "Hardware Upgrade Advisory",
        description:
          "Tailored guidance selecting compatible processors, storage, memory, and networking gear.",
      },
    ],
    products: [
      {
        name: "Laptops, Desktops & Tablets",
        category: "Personal & Business Computing",
        description:
          "Top-tier laptops, workstations, smartphones, and tablets from trusted international brands.",
      },
      {
        name: "Processors, Motherboards & Storage",
        category: "Computer Components",
        description:
          "High-performance internal components and reliable SSD/HDD storage built for demanding setups.",
      },
      {
        name: "Printers & Networking Equipment",
        category: "Office Infrastructure",
        description:
          "Enterprise printers, routers, switches, and connectivity gear for seamless office operations.",
      },
      {
        name: "Peripherals & Tech Accessories",
        category: "Accessories",
        description:
          "Keyboards, mice, monitors, gaming gear, and everyday digital productivity accessories.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "text-ict",
    logo: "/logos/ict-hub.png",
    logoOrientation: "wide",
    heroImage:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1400&q=85",
    relatedServiceId: "retail",
    relatedServiceLabel: "Retail Services",
  },
  {
    slug: "graciafab",
    name: "GraciaFab",
    shortName: "Gracia Fab",
    badgeText: "GF",
    sector: "Lifestyle & Events",
    navSubtitle: "Fashion, Beauty, Weddings & Rentals",
    tagline: "Your One-Stop Destination for Beauty, Styling & Events",
    summary:
      "Dynamic lifestyle subsidiary delivering makeup artistry, wardrobe styling, comprehensive wedding services, bridal wear rentals, and event décor.",
    paragraphs: [
      "GraciaFab is a dynamic and versatile subsidiary of BEMS GROUP, specializing in beauty, fashion, wedding services, and event rentals. We are committed to making every special occasion unforgettable by providing premium services tailored to the unique needs of each client. Whether you're looking for expert beauty services, fashion styling, or rentals for your event, GraciaFab offers exceptional quality and a personalized approach that ensures every detail is taken care of.",
      "We offer a wide range of services in the beauty and fashion industry, including makeup artistry, wardrobe styling, and professional event coordination. In addition, our wedding services provide you with everything you need to make your big day perfect, from bridal wear rentals to comprehensive event décor solutions.",
      "GraciaFab is your one-stop destination for all your event and styling needs. Our goal is to make every experience seamless, memorable, and special, ensuring you look and feel your best for every occasion.",
    ],
    capabilities: [
      "Makeup Artistry & Beauty Services",
      "Fashion Consultation & Wardrobe Styling",
      "Bridal Wear & Event Equipment Rentals",
      "Comprehensive Wedding Services",
      "Bespoke Event Décor Solutions",
      "Professional Event Coordination",
    ],
    servicesRendered: [
      {
        title: "Makeup Artistry & Beauty Care",
        description:
          "Personalized bridal, editorial, and special-occasion beauty services crafted with care.",
      },
      {
        title: "Fashion Design & Wardrobe Styling",
        description:
          "Curated personal styling, bespoke fashion consultation, and occasion wardrobe planning.",
      },
      {
        title: "Comprehensive Wedding Services",
        description:
          "Seamless end-to-end wedding styling, bridal preparation, and ceremony execution.",
      },
      {
        title: "Professional Event Coordination",
        description:
          "Detail-driven planning and on-the-day management making milestone celebrations effortless.",
      },
      {
        title: "Bespoke Event Décor & Ambiance",
        description:
          "Refined venue transformation and floral/spatial styling tailored to each theme.",
      },
      {
        title: "Tech-Enabled Fashion Experiences",
        description:
          "Modern consultation workflows combining creative craftsmanship with seamless client service.",
      },
    ],
    products: [
      {
        name: "Bridal Wear & Occasion Rentals",
        category: "Weddings & Rentals",
        description:
          "Curated bridal gowns, formal ensembles, and premium event rental collections.",
      },
      {
        name: "Beauty & Personal Care Line",
        category: "Beauty",
        description:
          "High-quality beauty essentials and curated personal care products for lasting radiance.",
      },
      {
        name: "Custom Apparel & Accessories",
        category: "Fashion",
        description:
          "Tailor-made outfits and refined finishing accessories crafted to individual style.",
      },
      {
        name: "Complete Event Décor Packages",
        category: "Events",
        description:
          "Coordinated décor installations and event rental suites designed for unforgettable occasions.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "text-g",
    logo: "/logos/graciafab.png",
    logoOrientation: "square",
    websiteUrl: "https://graciafab.com",
    websiteLabel: "graciafab.com",
    heroImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=85",
    relatedServiceId: "fashion",
    relatedServiceLabel: "Fashion, Beauty & Wedding",
  },
  {
    slug: "swift-logistics",
    name: "Swift Logistics Inc.",
    shortName: "Swift Logistics",
    badgeText: "SL",
    sector: "Logistics & Supply Chain",
    navSubtitle: "Shipping, Freight & Warehousing",
    tagline: "Redefining Logistics & Supply Chain Efficiency",
    summary:
      "Leading logistics and supply chain management subsidiary providing fast, reliable, and efficient logistics solutions to businesses and individuals.",
    paragraphs: [
      "Swift Logistics Inc., a proud subsidiary of BEMS GROUP, is a leading logistics and supply chain management company dedicated to providing fast, reliable, and efficient logistics solutions to businesses and individuals. Our focus is on delivering superior services in transportation, warehousing, distribution, and logistics management, ensuring that goods reach their destinations safely, on time, and in the most cost-effective manner.",
      "With a robust network of partners and an experienced team, Swift Logistics offers a wide range of services, including local and international shipping, inventory management, and freight forwarding. We are committed to streamlining the logistics process for our clients, helping businesses optimize their supply chains, reduce operational costs, and enhance delivery efficiency.",
      "Our mission is to redefine the logistics industry by combining technology, innovative solutions, and exceptional customer service to offer flexible and scalable services tailored to meet the unique needs of each client.",
    ],
    capabilities: [
      "Local & International Shipping",
      "Freight Forwarding & Cargo Management",
      "Warehousing & Distribution Centers",
      "Inventory & Supply Chain Optimization",
      "Cost-Effective Fleet & Delivery Tracking",
      "Flexible Business & Individual Logistics",
    ],
    servicesRendered: [
      {
        title: "Freight Forwarding & Cargo Management",
        description:
          "Coordinated commercial cargo handling ensuring safe, compliant transit across routes.",
      },
      {
        title: "Local & International Shipping",
        description:
          "Dependable domestic and cross-border shipping powered by a trusted global partner network.",
      },
      {
        title: "Warehousing & Distribution",
        description:
          "Secure storage facilities and structured regional distribution hubs reducing lead times.",
      },
      {
        title: "Inventory & Supply Chain Optimization",
        description:
          "Data-backed stock management and logistics planning lowering client operational costs.",
      },
      {
        title: "Last-Mile Delivery Services",
        description:
          "Fast, reliable doorstep fulfillment tailored for businesses, e-commerce, and individuals.",
      },
      {
        title: "Technology-Enabled Logistics Support",
        description:
          "Responsive dispatch visibility and scalable service tiers designed around client schedules.",
      },
    ],
    products: [
      {
        name: "Express Local & International Freight",
        category: "Shipping",
        description:
          "Flexible air, sea, and road freight forwarding solutions built for speed and safety.",
      },
      {
        name: "Managed Warehousing & Fulfillment",
        category: "Storage & Distribution",
        description:
          "Scalable inventory storage, order picking, and regional distribution packages.",
      },
      {
        name: "Enterprise Supply Chain Suites",
        category: "B2B Logistics",
        description:
          "End-to-end logistics management programs reducing overhead for commercial partners.",
      },
      {
        name: "Scheduled Last-Mile Delivery Plans",
        category: "Fulfillment",
        description:
          "Dependable recurring and on-demand delivery solutions for businesses and individuals.",
      },
    ],
    colorClass: "from-slate-900 to-slate-800",
    iconType: "chevrons",
    logo: "/logos/swift-logistics.png",
    logoOrientation: "wide",
    heroImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1400&q=85",
    relatedServiceId: "logistics",
    relatedServiceLabel: "Logistics & Trading",
  },
];

export function getSubsidiaryBySlug(slug: string): Subsidiary | undefined {
  return SUBSIDIARIES.find((s) => s.slug === slug);
}

export function getAllSubsidiarySlugs(): string[] {
  return SUBSIDIARIES.map((s) => s.slug);
}

export const ALL_FLAGSHIP_PRODUCTS = SUBSIDIARIES.flatMap((sub) =>
  (sub.flagshipProducts ?? []).map((product) => ({
    ...product,
    subsidiaryName: sub.name,
    subsidiaryShortName: sub.shortName,
    subsidiarySlug: sub.slug,
    colorClass: sub.colorClass,
  }))
);
