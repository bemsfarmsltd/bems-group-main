export type TestimonialSector =
  | "Technology"
  | "Agribusiness"
  | "Construction"
  | "Oil & Gas"
  | "Logistics"
  | "Training & Incubation";

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization?: string;
  sector: TestimonialSector;
  initials: string;
  featured?: boolean;
}

export const TESTIMONIAL_SECTORS: TestimonialSector[] = [
  "Technology",
  "Agribusiness",
  "Construction",
  "Oil & Gas",
  "Logistics",
  "Training & Incubation",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "sarah-lee",
    quote:
      "BEMS GROUP has consistently delivered outstanding results for our agribusiness projects, and their team is a pleasure to work with. Their expertise and dedication have been instrumental in achieving our goals, and I highly recommend them to anyone looking for reliable and innovative solutions in agribusiness.",
    author: "Sarah Lee",
    role: "Agribusiness Partner",
    sector: "Agribusiness",
    initials: "SL",
    featured: true,
  },
  {
    id: "david-mensah",
    quote:
      "Working with BEMS GROUP on tech development has been an incredible experience. Their team was professional, skilled, and deeply committed to innovation. The digital solutions they provided were top-notch, enabling us to achieve our objectives seamlessly. They're a company you can trust to elevate your tech projects.",
    author: "David Mensah",
    role: "Technology Consultant",
    sector: "Technology",
    initials: "DM",
    featured: true,
  },
  {
    id: "maria-fernandez",
    quote:
      "Our experience with BEMS GROUP in construction was exceptional. From planning to execution, they delivered a project that exceeded our expectations. The attention to detail, commitment to deadlines, and quality workmanship they demonstrated were truly impressive.",
    author: "Maria Fernandez",
    role: "Construction Client",
    sector: "Construction",
    initials: "MF",
    featured: true,
  },
  {
    id: "samuel-ojo",
    quote:
      "BEMS GROUP's expertise in oil and gas has been invaluable. They understand the intricacies of this industry and provide insightful, results-driven solutions. Their team is knowledgeable, responsive, and highly professional, making them a preferred partner for us.",
    author: "Samuel Ojo",
    role: "Oil & Gas Sector Partner",
    sector: "Oil & Gas",
    initials: "SO",
    featured: true,
  },
  {
    id: "jane-phillips",
    quote:
      "Swift Logistics Inc., a subsidiary of BEMS GROUP, has transformed our logistics operations. They provided tailored solutions that streamlined our supply chain and boosted our efficiency. Their dedication to customer satisfaction is unmatched, and we're thrilled with the partnership.",
    author: "Jane Phillips",
    role: "Logistics Client",
    sector: "Logistics",
    initials: "JP",
    featured: true,
  },
  {
    id: "jane-t",
    quote:
      "The Bems Group has consistently exceeded our expectations with their innovative tech solutions and exceptional service. Their team's dedication and expertise have been instrumental in our company's growth and efficiency. We couldn't ask for a better partner.",
    author: "Jane T.",
    role: "CEO",
    organization: "InnovateTech Solutions",
    sector: "Technology",
    initials: "JT",
  },
  {
    id: "ahmed-r",
    quote:
      "From initial consultations to project completion, The Bems Group has been outstanding. Their commitment to quality and timelines has allowed us to execute projects seamlessly. We look forward to many more successful ventures together.",
    author: "Ahmed R.",
    role: "Project Manager",
    organization: "Orion Energy",
    sector: "Oil & Gas",
    initials: "AR",
  },
  {
    id: "lara-s",
    quote:
      "The support and guidance we received from The Bems Group's incubation and tech training programs have been transformative. They helped us refine our strategy, scale our operations, and achieve milestones we never thought possible.",
    author: "Lara S.",
    role: "Co-Founder",
    organization: "Digital Insight Hub",
    sector: "Training & Incubation",
    initials: "LS",
  },
  {
    id: "olu-d",
    quote:
      "Our experience with The Bems Group has been nothing short of exceptional. They helped us navigate the complexities of tech-driven business development with clarity and professionalism, adding immense value to our enterprise.",
    author: "Olu D.",
    role: "Managing Director",
    organization: "AgroSolutions Inc.",
    sector: "Agribusiness",
    initials: "OD",
  },
  {
    id: "chris-p",
    quote:
      "Bems Group's approach to logistics and project management has brought new efficiencies to our operations. Their focus on precision and client satisfaction has turned them into an indispensable part of our business.",
    author: "Chris P.",
    role: "Head of Logistics",
    organization: "Swift Shipping Co.",
    sector: "Logistics",
    initials: "CP",
  },
];
