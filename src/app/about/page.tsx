import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeCtaBanner from "@/components/HomeCtaBanner";
import Reveal from "@/components/Reveal";
import EditorialPageBanner from "@/components/EditorialPageBanner";
import AnimatedCounter from "@/components/AnimatedCounter";
import JourneyTimeline from "@/components/JourneyTimeline";
import {
  EXECUTIVE_LEADERSHIP,
  SUBSIDIARY_DIRECTORS,
  CAC_REGISTRATIONS,
  PARTNERS_ROW_TECH,
  PARTNERS_ROW_CLIENTS,
  ADDITIONAL_INSTITUTIONAL_DIRECTORY,
  HONORS_AND_AWARDS,
  CSR_FOUNDATION,
  CORPORATE_CONTACT,
} from "@/data/corporate";

export const metadata: Metadata = {
  title: "About Us | BEMS GROUP – Founded 2004",
  description:
    "Founded in 2004 by Dr. Pastra Arinze Etie, BEMS GROUP is an indigenous, results-focused African conglomerate driving innovation across 11 subsidiaries.",
};

const STATS = [
  { value: "2004", label: "Founded in Nigeria" },
  { value: "11", label: "Operating Subsidiaries" },
  { value: "300+", label: "Successful Projects" },
  { value: "500+", label: "Satisfied Clients" },
];

const MISSION_PRINCIPLES = [
  {
    title: "Innovation",
    desc: "We champion creativity and embrace new technologies to build impactful solutions.",
  },
  {
    title: "Excellence",
    desc: "Superior quality in our products, services, and technical expertise.",
  },
  {
    title: "Integrity",
    desc: "Transparency, fairness, and ethical conduct across all relationships.",
  },
  {
    title: "Collaboration",
    desc: "Teamwork, open dialogue, and mutual support driving shared goals.",
  },
  {
    title: "Social & Environmental Responsibility",
    desc: "Minimizing environmental impact while championing community progress and inclusion.",
  },
];

const VISION_PILLARS = [
  "Global Leadership in Sustainable Innovation",
  "Corporate Responsibility & Environmental Stewardship",
  "Technology & Digital Transformation",
  "Culture of Excellence & Collaboration",
  "Empowering Communities through Accessible Solutions",
];

const CORE_VALUES = [
  {
    name: "Innovation",
    desc: "Embracing forward-thinking ideas and cutting-edge technologies to solve complex challenges.",
  },
  {
    name: "Excellence",
    desc: "Continuously raising standards across our products, services, and client experiences.",
  },
  {
    name: "Integrity",
    desc: "Operating with transparency, fairness, respect, and strict accountability.",
  },
  {
    name: "Collaboration",
    desc: "Empowering teams and partners to share knowledge and achieve common goals together.",
  },
  {
    name: "Social & Environmental Responsibility",
    desc: "Reducing our ecological footprint and investing in meaningful community impact.",
  },
  {
    name: "Customer-Centricity",
    desc: "Delivering tailored solutions and lasting relationships anchored on client success.",
  },
  {
    name: "Continuous Improvement",
    desc: "Encouraging lifelong learning, skill refinement, and adaptability across the group.",
  },
];

const TIMELINE = [
  {
    year: "2004",
    title: "The Beginning",
    desc: "Founded by Dr. Pastra Arinze Etie as Bems Network Ltd with a focus on quality technology delivery.",
  },
  {
    year: "2010",
    title: "Multi-Sector Expansion",
    desc: "Expanded capabilities into Construction, Consultancy, Real Estate, and enterprise infrastructure.",
  },
  {
    year: "2015",
    title: "Digital Innovation",
    desc: "Launched proprietary software platforms and technical capacity-building initiatives.",
  },
  {
    year: "2020",
    title: "Conglomerate Growth",
    desc: "Consolidated 10 operating subsidiaries and expanded into GovTech public revenue systems spanning ICT, Energy, Agribusiness, Media, Fashion, and Logistics.",
  },
  {
    year: "2025+",
    title: "Pan-African Future",
    desc: "Scaling proprietary platforms like EduClouds, PetroSwift, and SmartAIRS across Africa and beyond.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-16">
        <EditorialPageBanner
          breadcrumb="About us"
          eyebrow="Our Story & Heritage"
          title={
            <>
              About BEMS GROUP.{" "}
              <span className="italic text-[#FF7A33]">Two decades</span> of impact.
            </>
          }
          description="Founded in 2004 by Dr. Pastra Arinze Etie as Bems Network Ltd, The BEMS Group has grown into an indigenous, results-focused African conglomerate blending digital expertise with hands-on project execution across eleven specialized subsidiaries."
        >
          {/* 4-Stat Editorial Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[18px] bg-white/[0.06] backdrop-blur-md border border-white/12 p-6"
              >
                <p className="editorial-serif text-4xl sm:text-5xl text-white leading-none">
                  <AnimatedCounter value={stat.value} />
                </p>
                <p className="text-xs font-medium text-white/65 mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </EditorialPageBanner>

        {/* Founder & Group Chairman Feature */}
        <section className="py-16 md:py-24 bg-surface border-y border-hairline">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-5 fluted-backdrop-warm rounded-[22px] p-5 sm:p-6">
                  <div className="fluted-glass-overlay" />
                  <div className="relative z-10 aspect-[4/5] rounded-[16px] overflow-hidden border border-white/25 shadow-2xl bg-[#141416]">
                    <Image
                      src="/founder_portrait.png"
                      alt="Dr. Pastra Arinze Etie — Founder and Group Chairman"
                      fill
                      sizes="(max-width: 1024px) 100vw, 460px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    Founder &amp; Group Chairman
                  </p>
                  <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink">
                    Dr. Pastra Arinze Etie
                  </h2>
                  <div className="space-y-4 text-[15.5px] text-ink-secondary leading-[1.7]">
                    <p>
                      Founded in 2004 by Dr. Pastra Arinze Etie, The Bems Group began as
                      Bems Network Ltd, a bold venture rooted in 25+ years of cross-sector
                      entrepreneurial commitment to quality and innovation. A co-founder of
                      the Abia State Innovation Network (since 2002) and Fellow of both the
                      Fate Institute and Obama Foundation, Dr. Etie guides the group&apos;s
                      expansion across Nigeria, Ghana, and Dubai.
                    </p>
                    <p>
                      Operating under the corporate motto{" "}
                      <strong className="text-ink">{CORPORATE_CONTACT.motto}</strong>, our
                      four foundational pillars —{" "}
                      <strong className="text-ink">
                        {CORPORATE_CONTACT.pillars.join(" · ")}
                      </strong>{" "}
                      — unite digital engineering with large-scale physical delivery.
                    </p>
                    <p>
                      Today, The Bems Group stands at the forefront of institutional digital
                      transformation, delivering advanced, integrated services that
                      elevate public agencies, enterprises, and communities across Africa.
                    </p>
                  </div>
                  <blockquote className="pt-3 pl-5 border-l-2 border-brand">
                    <p className="editorial-serif italic text-2xl text-ink leading-snug">
                      &ldquo;We are proud to lead the charge in creating impactful
                      solutions that empower industries and elevate communities.&rdquo;
                    </p>
                  </blockquote>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Mission & Vision Split */}
        <section className="py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Purpose &amp; Direction
              </p>
              <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink">
                Guided by principle, focused on the future.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Mission Card */}
              <div className="rounded-[22px] bg-surface border border-hairline p-8 sm:p-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand mb-3">
                  Our Mission
                </p>
                <h3 className="editorial-serif text-3xl text-ink mb-4">
                  Empowering sustainable progress
                </h3>
                <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-6">
                  At BEMS Group, our mission is to empower our employees and partners to
                  deliver innovative, high-quality solutions that address the evolving
                  needs of our clients while driving sustainable development.
                </p>
                <div className="space-y-3 pt-5 border-t border-hairline">
                  {MISSION_PRINCIPLES.map((p) => (
                    <div key={p.title} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-brand-soft text-brand flex items-center justify-center text-[10px] font-bold mt-0.5 flex-shrink-0">
                        ✓
                      </span>
                      <p className="text-xs sm:text-sm text-ink-secondary">
                        <strong className="text-ink">{p.title}:</strong> {p.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vision Card */}
              <div className="rounded-[22px] bg-surface border border-hairline p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand mb-3">
                    Our Vision
                  </p>
                  <h3 className="editorial-serif text-3xl text-ink mb-4">
                    Globally recognized sustainable leadership
                  </h3>
                  <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-6">
                    BEMS Group envisions becoming a globally recognized leader in
                    delivering innovative solutions that enhance quality of life and
                    foster sustainable development across diverse industries.
                  </p>
                  <div className="space-y-3 pt-5 border-t border-hairline">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted mb-2">
                      Five Vision Pillars
                    </p>
                    {VISION_PILLARS.map((pillar, i) => (
                      <div key={pillar} className="flex items-center gap-3 text-sm">
                        <span className="text-xs font-bold text-brand tabular-nums">
                          0{i + 1}
                        </span>
                        <span className="font-medium text-ink">{pillar}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7 Core Values */}
        <section className="py-16 md:py-24 bg-surface border-y border-hairline">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Our Compass
              </p>
              <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink">
                Seven core values that shape every decision.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.name}
                  className="rounded-[18px] bg-elevated border border-hairline p-6"
                >
                  <span className="text-xs font-bold text-brand tabular-nums block mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="editorial-serif text-2xl text-ink mb-2">
                    {val.name}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Self-Drawing Milestones Journey */}
        <section className="py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Milestones
              </p>
              <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink">
                Our journey since 2004
              </h2>
            </div>

            <JourneyTimeline milestones={TIMELINE} />
          </div>
        </section>

        {/* Executive Leadership & Subsidiary Directors */}
        <section
          id="leadership"
          className="scroll-mt-24 py-16 md:py-24 bg-surface border-y border-hairline"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Governance &amp; Stewardship
              </p>
              <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink mb-3">
                Executive leadership &amp; subsidiary directors
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary">
                Cross-disciplinary leaders guiding operations across{" "}
                {CORPORATE_CONTACT.regionalFootprint}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {EXECUTIVE_LEADERSHIP.map((leader) => (
                <div
                  key={leader.name}
                  className="rounded-[20px] bg-elevated border border-hairline p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-[12px] bg-[#17171A] text-white border-t-2 border-t-[#FB5802] text-sm font-bold flex items-center justify-center mb-5">
                      {leader.initials}
                    </div>
                    <h3 className="editorial-serif text-2xl text-ink mb-1">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand mb-3">
                      {leader.role}
                    </p>
                    {leader.bio && (
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {leader.bio}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[22px] bg-elevated border border-hairline p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted text-center mb-6">
                GMD&apos;s Office &amp; Operating Company Leadership
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SUBSIDIARY_DIRECTORS.map((person) => (
                  <div
                    key={person.name}
                    className="flex items-center gap-3.5 rounded-[14px] bg-surface border border-hairline p-4"
                  >
                    <div className="w-10 h-10 rounded-[10px] bg-brand-soft text-brand text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {person.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink truncate">
                        {person.name}
                      </p>
                      <p className="text-xs text-ink-secondary leading-snug">
                        {person.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Partners, Technical Alliances & Institutional Clients Directory */}
        <section id="partners" className="scroll-mt-24 py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Alliances &amp; Institutional Trust
              </p>
              <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink mb-3">
                Partners, technical alliances &amp; clients since 2004
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary">
                Collaborating with leading payment switches, global cloud vendors,
                financial institutions, and public-sector bodies across Africa and beyond.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10">
              {[...PARTNERS_ROW_TECH, ...PARTNERS_ROW_CLIENTS].map((partner) => (
                <div
                  key={`${partner.category}-${partner.name}`}
                  className="rounded-[16px] bg-elevated border border-hairline p-4 flex flex-col items-center justify-center gap-2.5 hover:border-brand/50 transition-colors"
                >
                  <div className="w-full h-14 rounded-[10px] bg-white border border-black/5 px-3 flex items-center justify-center">
                    {partner.logo ? (
                      <div
                        className={`relative ${
                          partner.logo.endsWith("educlouds.png")
                            ? "w-12 h-11"
                            : "w-32 h-9"
                        }`}
                      >
                        <Image
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-[#17171A]">
                        {partner.name}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted text-center">
                    {partner.category}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-[20px] bg-surface border border-hairline p-6 sm:p-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-4">
                Additional Institutional Clients &amp; Global Affiliations
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {ADDITIONAL_INSTITUTIONAL_DIRECTORY.map((org) => (
                  <span
                    key={org}
                    className="px-3.5 py-1.5 rounded-full bg-elevated border border-hairline text-xs font-medium text-ink-secondary"
                  >
                    {org}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Corporate Registrations (CAC) & Honors */}
        <section
          id="governance"
          className="scroll-mt-24 py-16 md:py-24 bg-surface border-y border-hairline"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="max-w-3xl mx-auto text-center mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                  Corporate Governance &amp; Compliance
                </p>
                <h2 className="editorial-h2 text-[34px] sm:text-[44px] text-ink mb-3">
                  Verified CAC registrations &amp; ethical charter
                </h2>
                <p className="text-sm text-ink-secondary">
                  Registered with the Corporate Affairs Commission (Nigeria) and anchored
                  in Transparency, Accountability, Respect, and Compliance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {CAC_REGISTRATIONS.map((reg) => (
                  <div
                    key={reg.rcNumber}
                    className="rounded-[18px] bg-elevated border border-hairline p-6"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand mb-2">
                      {reg.rcNumber}
                    </p>
                    <h3 className="editorial-serif text-2xl text-ink mb-1">
                      {reg.company}
                    </h3>
                    <p className="text-xs font-medium text-ink-muted mb-3">
                      Incorporated {reg.incorporatedDate}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {reg.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Curated Honors & Industry Recognitions */}
            <div>
              <div className="max-w-3xl mx-auto text-center mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                  Awards &amp; Recognition
                </p>
                <h2 className="editorial-h2 text-[34px] sm:text-[44px] text-ink">
                  Selected honors, awards &amp; fellowships
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {HONORS_AND_AWARDS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[16px] bg-elevated border border-hairline p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-brand">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-semibold text-ink-muted">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-ink mb-1.5 leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {item.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CSR — The Baby Angels Foundation */}
        <section className="py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[24px] bg-elevated border border-hairline p-8 sm:p-12 text-center max-w-4xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Corporate Social Responsibility &bull; Est. {CSR_FOUNDATION.founded}
              </p>
              <h2 className="editorial-h2 text-[34px] sm:text-[44px] text-ink mb-4">
                {CSR_FOUNDATION.name}
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl mx-auto mb-6">
                {CSR_FOUNDATION.summary} Founded by {CSR_FOUNDATION.founders} and
                directed by {CSR_FOUNDATION.executiveDirector}.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={CSR_FOUNDATION.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Visit thebabyangelsfoundation.com</span>
                  <span>→</span>
                </a>
                <a
                  href={`mailto:${CSR_FOUNDATION.email}`}
                  className="btn-secondary"
                >
                  <span>{CSR_FOUNDATION.email}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
