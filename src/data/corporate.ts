export interface PartnerBrand {
  name: string;
  category:
    | "Technical & Fintech"
    | "Foreign Collaboration"
    | "Institutional Client"
    | "Affiliation";
  logo?: string;
  note?: string;
}

export interface CacRegistration {
  company: string;
  rcNumber: string;
  incorporatedDate: string;
  role: string;
}

export interface ExecutiveLeader {
  name: string;
  role: string;
  group: "Executive Leadership" | "GMD Office" | "Subsidiary Leadership";
  bio?: string;
  initials: string;
  hasPortrait?: boolean;
}

export type HonorCategory =
  | "Industry Award"
  | "Leadership & Peace"
  | "Institutional Fellowship"
  | "Academic & Patronage";

export interface HonorRecognition {
  id: string;
  title: string;
  issuer: string;
  recipient: string;
  year: string;
  category: HonorCategory;
  image: string;
  citation: string;
  featured?: boolean;
}

export interface VerifiedProjectEntry {
  year: string;
  title: string;
  client: string;
  sector: "GovTech & Software" | "Networking & Security" | "Infrastructure & Solar";
  subsidiary: string;
  location: string;
}

export const CORPORATE_CONTACT = {
  motto: "Innovative • Timely • Dependable",
  pillars: ["Integrated Solution", "Technology", "Infrastructure", "Operation"],
  headquarters: "2/3 Bende Rd., Bems Junction, Bende Rd. by Finbarrs's Rd., Umuahia, Abia State, Nigeria",
  regionalFootprint: "Lagos | Benin | Owerri | Umuahia | Accra",
  globalPresence: "Operating across Nigeria, Ghana & Dubai",
  email: "Info@thebemsgroup.com",
  phones: ["+234 803 744 7068", "+234 806 999 1362"],
  website: "https://www.thebemsgroup.com",
  hours: "Monday – Friday · 8:00 AM – 5:00 PM (WAT)",
};

export const PARTNERS_ROW_TECH: PartnerBrand[] = [
  { name: "Interswitch", category: "Technical & Fintech", logo: "/logos/partners/interswitch.svg" },
  { name: "Microsoft", category: "Foreign Collaboration", logo: "/logos/partners/microsoft.svg" },
  { name: "Amazon", category: "Foreign Collaboration", logo: "/logos/partners/amazon.svg" },
  { name: "Paystack", category: "Technical & Fintech", logo: "/logos/partners/paystack.png" },
  { name: "Flutterwave", category: "Technical & Fintech", logo: "/logos/partners/flutterwave.png" },
  { name: "GTBank", category: "Technical & Fintech", logo: "/logos/partners/gtbank.png" },
  { name: "Moniepoint MFB", category: "Technical & Fintech", logo: "/logos/partners/moniepoint.png" },
  { name: "Access Bank", category: "Technical & Fintech", logo: "/logos/partners/access-bank.png" },
  { name: "Keystone Bank", category: "Technical & Fintech", logo: "/logos/partners/keystone-bank.png" },
  { name: "NIBSS", category: "Technical & Fintech", logo: "/logos/partners/nibss.png" },
  { name: "Squad", category: "Technical & Fintech", logo: "/logos/partners/squad.png" },
  { name: "Termii", category: "Technical & Fintech", logo: "/logos/partners/termii.png" },
  { name: "Grafana Loki", category: "Technical & Fintech", logo: "/logos/partners/grafana-loki.png" },
  { name: "Hikvision", category: "Foreign Collaboration", logo: "/logos/partners/hikvision.svg" },
];

export const PARTNERS_ROW_CLIENTS: PartnerBrand[] = [
  { name: "USAID", category: "Institutional Client", logo: "/logos/partners/usaid.svg" },
  { name: "Abia State Government", category: "Institutional Client", logo: "/logos/partners/abia-state.png" },
  { name: "Gombe State Government", category: "Institutional Client", logo: "/logos/partners/gombe-state.png" },
  { name: "UBA", category: "Institutional Client", logo: "/logos/partners/uba.png" },
  { name: "MOUAU Umudike", category: "Institutional Client", logo: "/logos/partners/mouau.png" },
  { name: "Globacom", category: "Institutional Client", logo: "/logos/partners/glo.png" },
  { name: "Nigeria Labour Congress (NLC)", category: "Institutional Client", logo: "/logos/partners/nlc.png" },
  { name: "Lifeline Assembly Inc. (UK)", category: "Institutional Client", logo: "/logos/partners/lifeline-assembly.png" },
  { name: "EduClouds", category: "Technical & Fintech", logo: "/logos/educlouds.png" },
  { name: "El Roi London University", category: "Technical & Fintech", logo: "/logos/partners/el-roi-london.png" },
  { name: "LeibGroup", category: "Foreign Collaboration", logo: "/logos/partners/leibgroup.png" },
  { name: "Cyberpact Solutions", category: "Foreign Collaboration", logo: "/logos/partners/cyberpact.png" },
  { name: "Astra", category: "Foreign Collaboration", logo: "/logos/partners/astra.png" },
  { name: "ATIN", category: "Affiliation", logo: "/logos/partners/atin.png" },
  { name: "ISN Hubs", category: "Affiliation", logo: "/logos/partners/isn-hubs.png" },
];

export const ADDITIONAL_INSTITUTIONAL_DIRECTORY = [
  "Nigerian Army Headquarters (Abuja)",
  "NRCRI Umudike",
  "ASOPADEC",
  "Customary Court of Appeal, Umuahia",
  "Gregory University, Uturu",
  "Okigwe Microfinance Bank",
  "Saclux Industries Ltd",
  "Dial a Doctor Direct",
  "Hyperia",
  "Tonimas Group",
  "International Human Rights Parliament (IHRP)",
  "WADA",
];

export const CAC_REGISTRATIONS: CacRegistration[] = [
  {
    company: "Bems Network Limited",
    rcNumber: "RC 504,912",
    incorporatedDate: "February 18, 2004",
    role: "Founding Engineering, Telecommunications & Security Infrastructure Entity",
  },
  {
    company: "Zi-Bems Oil Ltd",
    rcNumber: "RC 1853071",
    incorporatedDate: "October 22, 2021",
    role: "Energy Distribution, Petroleum Logistics & Allied Services Entity",
  },
  {
    company: "BemsSoft Hub Ltd",
    rcNumber: "RC 7270518",
    incorporatedDate: "December 19, 2023",
    role: "Enterprise Software, AI, GovTech & Cloud Platforms Entity",
  },
];

export const EXECUTIVE_LEADERSHIP: ExecutiveLeader[] = [
  {
    name: "Dr. Pastra Arinze Etie",
    role: "Founder & Group Managing Director",
    group: "Executive Leadership",
    initials: "PE",
    hasPortrait: true,
    bio: "25+ years of cross-sector entrepreneurship. Co-founder of the Abia State Innovation Network (since 2002); Fellow of the Fate Institute and Obama Foundation.",
  },
  {
    name: "Grace Onyinyechi Nwosu",
    role: "Group Executive Director, Corporate Administration",
    group: "Executive Leadership",
    initials: "GN",
    bio: "Leads corporate administration, institutional governance, regulatory compliance, and administrative operations across all group entities.",
  },
  {
    name: "Ugodu Kelechi Emmanuel",
    role: "Group Executive Director, Operations",
    group: "Executive Leadership",
    initials: "UE",
    bio: "Directs multi-sector project execution, engineering field delivery, partner integration, and operational excellence across Nigeria and West Africa.",
  },
];

export const SUBSIDIARY_DIRECTORS: ExecutiveLeader[] = [
  {
    name: "John Etim Okon",
    role: "Executive Director, Bems Network Limited",
    group: "Subsidiary Leadership",
    initials: "JO",
  },
  {
    name: "Similowo Odayomi",
    role: "Team Leader, BemsSoft Hub Ltd",
    group: "Subsidiary Leadership",
    initials: "SO",
  },
  {
    name: "Ebuka Etie",
    role: "Executive Director, Bems Knowledge Transfer Center",
    group: "Subsidiary Leadership",
    initials: "EE",
  },
  {
    name: "Walter Onyema",
    role: "Director, BemsFarms",
    group: "Subsidiary Leadership",
    initials: "WO",
  },
  {
    name: "Justice Okeke",
    role: "Director, The ICT Hub",
    group: "Subsidiary Leadership",
    initials: "JK",
  },
  {
    name: "Obi Onydikachi",
    role: "Executive Director",
    group: "Subsidiary Leadership",
    initials: "OO",
  },
  {
    name: "Daramola Mercy Omolade",
    role: "Secretary, GMD's Office",
    group: "GMD Office",
    initials: "DO",
  },
  {
    name: "Frank Dozie Hart",
    role: "Business Development Officer, GMD's Office",
    group: "GMD Office",
    initials: "FH",
  },
  {
    name: "Ngozika Nnabuife",
    role: "Executive Director, The Baby Angels Foundation",
    group: "GMD Office",
    initials: "NN",
  },
];

export const HONORS_AND_AWARDS: HonorRecognition[] = [
  {
    id: "napps-ict-provider",
    title: "Outstanding ICT Provider of the Year",
    issuer: "National Association of Proprietors of Private Schools (NAPPS), Abia State",
    recipient: "Dr. Arinze P. Etie",
    year: "Oct 2017",
    category: "Industry Award",
    image: "/awards/napps-ict-provider.jpg",
    citation:
      "Award for Excellence presented at the 13th NAPPS Day Anniversary Celebration at Ibeku High School, Umuahia, honoring pioneering institutional ICT delivery.",
    featured: true,
  },
  {
    id: "wasup-kwame-nkrumah",
    title: "Kwame Nkrumah Exemplary Leadership Honor",
    issuer: "West Africa Students Union Parliament (WASUP)",
    recipient: "Engr. Pastra Arinze Etie (Bems Network Ltd)",
    year: "Regional",
    category: "Leadership & Peace",
    image: "/awards/wasup-kwame-nkrumah.jpg",
    citation:
      "Presented across West Africa for hard work, transformational leadership, and sustained dedication to youth development and nation building.",
    featured: true,
  },
  {
    id: "p4p-peace-ambassador",
    title: "Peace Ambassador Award",
    issuer: "Partners for Peace in the Niger Delta (P4P)",
    recipient: "Dr. Arinze Pastra Etie",
    year: "Nov 2022",
    category: "Leadership & Peace",
    image: "/awards/p4p-peace-ambassador.jpg",
    citation:
      "Conferred on 17th November, 2022 in recognition of sustained investment in humanitarian services aimed at peaceable community living.",
    featured: true,
  },
  {
    id: "bems-farms-innovative",
    title: "Farmer's Innovative Award",
    issuer: "Agricultural Sector Recognition",
    recipient: "Bems Farms",
    year: "Sector Award",
    category: "Industry Award",
    image: "/awards/bems-farms-innovative.jpg",
    citation:
      "Presented directly to Bems Farms in recognition and appreciation of agricultural innovation, institutional contributions, and enterprise support.",
    featured: true,
  },
  {
    id: "nigerian-heroes-icon",
    title: "Icon of Societal Transformation",
    issuer: "Nigerian Heroes Patriotism Awards",
    recipient: "Dr. Pastra Arinze Etie (GMD, Bems Group)",
    year: "National",
    category: "Leadership & Peace",
    image: "/awards/nigerian-heroes-icon.jpg",
    citation:
      "Certificate of Excellence recognizing ethical governance, societal mentorship, and impactful leadership in national development.",
  },
  {
    id: "morris-cerullo-doctorate",
    title: "Honorary Doctorate Degree in Humanities (Honoris Causa)",
    issuer: "Morris Cerullo Christian University (affil. Pacific Western University, Denver, CO)",
    recipient: "Dr. Pastra Arinze Etie",
    year: "Apr 2012",
    category: "Academic & Patronage",
    image: "/awards/morris-cerullo-doctorate.jpg",
    citation:
      "Conferred by the Board of Trustees on 8th April, 2012 (Umuahia Campus) in recognition of philanthropy, civic leadership, and humanitarian service.",
  },
  {
    id: "ompan-patron",
    title: "Special Recognition as Patron",
    issuer: "Abia Online Media Publishers (OMPAN)",
    recipient: "Dr. Pastra Arinze Etie",
    year: "Dec 2023",
    category: "Academic & Patronage",
    image: "/awards/ompan-patron.jpg",
    citation:
      "Crystal plaque presented on 12th December, 2023 honoring encouragement and support toward digital media growth and practitioner wellbeing in Abia State and beyond.",
  },
  {
    id: "commonwealth-global-ambassador",
    title: "Global Ambassador",
    issuer: "Commonwealth Entrepreneurs Club (thece.club)",
    recipient: "Pastra Arinze Etie",
    year: "Global",
    category: "Institutional Fellowship",
    image: "/awards/commonwealth-global-ambassador.jpg",
    citation:
      "Appointed Global Ambassador championing cross-border trade, entrepreneurial partnerships, and private-sector innovation across the Commonwealth.",
  },
  {
    id: "ihrp-country-coordinator",
    title: "Country Co-ordinator — Nigeria",
    issuer: "International Human Rights Protection (IHRP)",
    recipient: "Dr. Pastra Arinze Etie",
    year: "2021",
    category: "Leadership & Peace",
    image: "/awards/ihrp-country-coordinator.jpg",
    citation:
      "Official appointment (Ref. IHRP/Nigeria/Apt/2021/01) recognizing consistent social welfare advocacy and civic service across Nigeria.",
  },
  {
    id: "cnmadps-morocco",
    title: "Certificate of Membership — CNMADPS",
    issuer: "Moroccan National Authority for Self-Defense & Special Protection",
    recipient: "Pastra Arinze Etie",
    year: "2021–2022",
    category: "Institutional Fellowship",
    image: "/awards/cnmadps-morocco.jpg",
    citation:
      "Official international membership registration conferred by the General President of CNMADPS, Kingdom of Morocco (01/06/2021 – 01/06/2022).",
  },
  {
    id: "yali-fellowship",
    title: "YALI Network Entrepreneurship Certification",
    issuer: "Young African Leaders Initiative (U.S. Dept. of State)",
    recipient: "Arinze Etie",
    year: "Jan 2015",
    category: "Institutional Fellowship",
    image: "/awards/yali-fellowship.jpg",
    citation:
      "Certified completion on January 7, 2015 of the YALI Network Business and Entrepreneurship leadership curriculum.",
  },
  {
    id: "obama-fate-fellowship",
    title: "Obama Foundation & Fate Institute Fellow",
    issuer: "Entrepreneurship & Civic Leadership Fellowships",
    recipient: "Dr. Pastra Arinze Etie",
    year: "Fellowship",
    category: "Institutional Fellowship",
    image: "/awards/obama-fate-fellowship.svg",
    citation:
      "Alumni fellow in African enterprise leadership, institutional governance, and sustainable public-private innovation.",
  },
];

export const CSR_FOUNDATION = {
  name: "The Baby Angels Foundation",
  founded: "2020",
  founders: "Dr. & Mrs. Pastra Arinze Etie",
  executiveDirector: "Ngozika Nnabuife",
  summary:
    "BEMS GROUP's dedicated corporate social responsibility arm established in 2020 to champion humanitarian outreach, maternal and child welfare, education access, and community upliftment.",
  website: "https://www.thebabyangelsfoundation.com",
  email: "info@thebabyangelsfoundation.com",
  phone: "+234 803 744 7068",
};

export const VERIFIED_PROJECT_LEDGER: VerifiedProjectEntry[] = [
  {
    year: "2023",
    title: "Church Management System Deployment",
    client: "Life Line Assembly Church Inc. (UK)",
    sector: "GovTech & Software",
    subsidiary: "BemsSoft Hub Ltd",
    location: "United Kingdom",
  },
  {
    year: "2023",
    title: "Enterprise Security Application Deployment",
    client: "Nigerian Army Headquarters",
    sector: "GovTech & Software",
    subsidiary: "BemsSoft Hub Ltd",
    location: "Abuja, Nigeria",
  },
  {
    year: "2022–2024",
    title: "SmartIRS Digital Tax & Revenue Management System",
    client: "Abia State & Edo State Internal Revenue Services",
    sector: "GovTech & Software",
    subsidiary: "SmartAIRS Gov Technologies Ltd",
    location: "Umuahia & Benin City",
  },
  {
    year: "2022",
    title: "Judicial IT Infrastructure & Computer Equipment Deployment",
    client: "Customary Court of Appeal",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Umuahia, Abia State",
  },
  {
    year: "2022",
    title: "Core Banking Local Area Network & Full Enterprise Setup",
    client: "Okigwe Microfinance Bank",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Okigwe, Imo State",
  },
  {
    year: "2021",
    title: "Filling Station Management Software & Leak Detectors",
    client: "Multi-Site Petroleum Outlets",
    sector: "GovTech & Software",
    subsidiary: "Bems Network Ltd / Zi-Bems",
    location: "Nigeria",
  },
  {
    year: "2020",
    title: "100+ Digital Surveillance & Security Solutions",
    client: "Public & Enterprise Institutions",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Nigeria & Ghana",
  },
  {
    year: "2020",
    title: "Industrial Campus Computer & Networking Equipment",
    client: "Saclux Industries Ltd",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Umuahia, Abia State",
  },
  {
    year: "2019",
    title: "1,000-Mast High-Speed Internet Backbone Rigging",
    client: "Regional Telecommunications Rollout",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Umuahia & Environs",
  },
  {
    year: "2019",
    title: "Remote Surveillance Cameras with Facial Detection",
    client: "Commercial & Institutional Facilities",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Nationwide, Nigeria",
  },
  {
    year: "2019",
    title: "Walk-Through Metal Detector Security Installation",
    client: "Major General N. Ijomah Foundation Building",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Nigeria",
  },
  {
    year: "2019",
    title: "USAID & WADA Solar-Powered Borehole Installations",
    client: "WADA & USAID Community Water Projects",
    sector: "Infrastructure & Solar",
    subsidiary: "Bems Network / BemsStraz",
    location: "Abia & Akwa Ibom States",
  },
  {
    year: "2019",
    title: "Solar-Powered Street Light Infrastructure",
    client: "Municipal & Private Estate Stakeholders",
    sector: "Infrastructure & Solar",
    subsidiary: "Bems Network / BemsStraz",
    location: "Abuja, Abia & Anambra",
  },
  {
    year: "2018",
    title: "Abia State E-Library Infrastructure Implementation",
    client: "Abia State Government",
    sector: "GovTech & Software",
    subsidiary: "Bems Network Ltd",
    location: "Umuahia, Abia State",
  },
  {
    year: "2018",
    title: "Smart Classroom Supply & Installation",
    client: "Gregory University",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Uturu, Abia State",
  },
  {
    year: "2018",
    title: "Virtual Call Centre Mobile App Customization",
    client: "Dial-a-Doc (Dial a Doctor Direct)",
    sector: "GovTech & Software",
    subsidiary: "Bems Network Ltd",
    location: "Regional",
  },
  {
    year: "2017",
    title: "Government Guest House Computerization & Supply",
    client: "Gombe State Government",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Gombe State",
  },
  {
    year: "2017",
    title: "Nigeria Labour Building CCTV Installation",
    client: "Nigeria Labour Congress (NLC)",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Abuja, Nigeria",
  },
  {
    year: "2017",
    title: "Digital Security & Surveillance System Deployment",
    client: "Grace and Mercy Pharmacy",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Umuahia, Abia State",
  },
  {
    year: "2016",
    title: "University E-Library & Digital Library Systems",
    client: "Michael Okpara University of Agriculture (MOUAU)",
    sector: "GovTech & Software",
    subsidiary: "Bems Network / BemsSoft",
    location: "Umudike, Abia State",
  },
  {
    year: "Ongoing",
    title: "Biometric Door Control & Hotel Management Software",
    client: "Multi-City Hospitality Operators",
    sector: "Networking & Security",
    subsidiary: "Bems Network Ltd",
    location: "Nationwide, Nigeria",
  },
  {
    year: "Ongoing",
    title: "Design & Build Construction, Renovation & Borehole Drilling",
    client: "Institutional & Private Property Developments",
    sector: "Infrastructure & Solar",
    subsidiary: "BemsStraz Construction Ltd",
    location: "Nigeria",
  },
];
