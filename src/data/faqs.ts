export type FaqCategory =
  | "Company & Sectors"
  | "Services & Training"
  | "Partnerships & Quotes"
  | "Privacy & Careers";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  ctaLabel?: string;
  ctaHref?: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  "Company & Sectors",
  "Services & Training",
  "Partnerships & Quotes",
  "Privacy & Careers",
];

export const FAQS: FaqItem[] = [
  {
    id: "industries-served",
    question: "What industries does BEMS GROUP serve?",
    answer:
      "We specialize in multiple sectors, including Information and Communication Technology (ICT), GovTech & Public Revenue, Construction, Agribusiness, Real Estate, Oil & Gas, Logistics & Supply Chain, Media Production, Fashion & Events, and Consultancy Services. Our versatile expertise across 11 operating subsidiaries allows us to meet the diverse needs of individuals, enterprises, and public institutions.",
    category: "Company & Sectors",
    ctaLabel: "Explore Our Subsidiaries",
    ctaHref: "/subsidiaries",
  },
  {
    id: "services-provided",
    question: "What services does BEMS GROUP provide?",
    answer:
      "BEMS GROUP offers a wide range of services, including technology development, project management, business consulting, training programs, procurement solutions, construction and civil engineering, energy supply, sustainable agribusiness, logistics, and real estate services. For a comprehensive overview of all 12 offerings, visit our Services page.",
    category: "Services & Training",
    ctaLabel: "Explore Our Services",
    ctaHref: "/services",
  },
  {
    id: "partner-with-bems",
    question: "Can I partner with BEMS GROUP for my business project?",
    answer:
      "Absolutely. BEMS GROUP values strategic partnerships and collaborations that drive innovation and mutual success across both public and private sectors. Visit our Contact Us page to get in touch, and a member of our team will discuss partnership opportunities with you.",
    category: "Partnerships & Quotes",
    ctaLabel: "Start a Partnership Conversation",
    ctaHref: "/contact?subject=Business%20Partnership%20Inquiry",
  },
  {
    id: "location",
    question: "Where is BEMS GROUP located?",
    answer:
      "Our operational headquarters is at 3 Bende Road, Along Finbarr's Junction, Umuahia, Abia State, Nigeria, supported by offices and operations across Abuja, Umuahia, Okigwe, and Accra (serving clients across Nigeria, Ghana, and Dubai). Refer to our Contact Us page for direct phone lines and inquiries.",
    category: "Company & Sectors",
    ctaLabel: "View Contact Information",
    ctaHref: "/contact",
  },
  {
    id: "training-programs",
    question: "Does BEMS GROUP offer training and development programs?",
    answer:
      "Yes. Through Bems Institute of Technology & Vocational Studies, we provide specialized training, hands-on lab programs, industry certifications, workshops, and corporate training designed to enhance skills in technology, AI, cybersecurity, business management, and operational efficiency.",
    category: "Services & Training",
    ctaLabel: "Visit Bems Institute Profile",
    ctaHref: "/subsidiaries?company=bems-institute-of-technology",
  },
  {
    id: "get-a-quote",
    question: "How can I get a quote for BEMS GROUP's services?",
    answer:
      "To receive a tailored quote, simply reach out through our Contact Us form with details about your project scope, preferred subsidiary, or service needs. Our team will review your requirements and get back to you promptly with a customized proposal.",
    category: "Partnerships & Quotes",
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?subject=Request%20a%20Service%20Quote",
  },
  {
    id: "data-privacy-security",
    question: "How does BEMS GROUP approach data privacy and security?",
    answer:
      "At BEMS GROUP, we prioritize data privacy and adhere to strict security protocols — including encryption measures, regular security audits, and authorized-only access controls — to protect client information. You can also request access, corrections, or deletion of your data at any time.",
    category: "Privacy & Careers",
    ctaLabel: "Read Privacy Policy & Terms",
    ctaHref: "/privacy",
  },
  {
    id: "job-applications",
    question: "How can I inquire about career opportunities at BEMS GROUP?",
    answer:
      "While we do not have active public openings listed at the moment, we are always glad to hear from talented professionals interested in future opportunities across BEMS GROUP and our subsidiaries. Reach out via our Contact Us page to share your interest with our team.",
    category: "Privacy & Careers",
    ctaLabel: "Contact Our Team",
    ctaHref: "/contact?subject=General%20Talent%20Inquiry",
  },
];
