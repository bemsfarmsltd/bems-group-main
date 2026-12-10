import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeCtaBanner from "@/components/HomeCtaBanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us | BEMS GROUP – Founded 2004",
  description:
    "Founded in 2004 by Dr. Pastra Arinze Etie, BEMS GROUP is an indigenous, results-focused African conglomerate driving innovation across 10 subsidiaries.",
};

const STATS = [
  { value: "2004", label: "Founded in Nigeria" },
  { value: "10", label: "Operating Subsidiaries" },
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
    desc: "Consolidated 10 operating subsidiaries spanning ICT, Energy, Agribusiness, Media, Fashion, and Logistics.",
  },
  {
    year: "2025+",
    title: "Pan-African Future",
    desc: "Scaling proprietary platforms like EduClouds, PetroSwift, and SmartAirs across Africa and beyond.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24">
        {/* Editorial Hero */}
        <section className="pt-8 pb-14 md:pt-14 md:pb-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-ink-muted mb-6">
              <Link href="/" className="hover:text-brand transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ink font-medium">About us</span>
            </nav>

            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Our Story &amp; Heritage
              </p>
              <h1 className="editorial-h1 text-[44px] sm:text-[62px] text-ink mb-6">
                About BEMS GROUP.{" "}
                <span className="italic text-brand">Two decades</span> of impact.
              </h1>
              <p className="text-[17px] sm:text-[19px] text-ink-secondary leading-[1.6] max-w-3xl">
                Founded in 2004 by Dr. Pastra Arinze Etie as Bems Network Ltd, The BEMS
                Group has grown into an indigenous, results-focused African conglomerate
                blending digital expertise with hands-on project execution across ten
                specialized subsidiaries.
              </p>
            </div>

            {/* 4-Stat Editorial Bar */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[18px] bg-surface border border-hairline p-6"
                >
                  <p className="editorial-serif text-4xl sm:text-5xl text-ink leading-none">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-ink-muted mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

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
                      Bems Network Ltd, a bold venture rooted in a commitment to
                      innovation and quality. Under Dr. Etie’s visionary leadership, Bems
                      Network Ltd evolved into the dynamic conglomerate it is today.
                    </p>
                    <p>
                      Our mission is simple but powerful: to improve the quality of life
                      and work for clients in both the public and private sectors by
                      designing, developing, building, procuring, and supporting a wide
                      array of technology-driven services tailored to evolving demands.
                    </p>
                    <p>
                      Today, The Bems Group stands at the forefront of digital
                      transformation, delivering advanced, integrated services that
                      reshape business practices and elevate communities across Africa.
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
            <div className="max-w-2xl mb-12">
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
            <div className="max-w-2xl mb-12">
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

        {/* Milestones Journey */}
        <section className="py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Milestones
              </p>
              <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink">
                Our journey since 2004
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {TIMELINE.map((m) => (
                <div
                  key={m.year}
                  className="rounded-[18px] bg-surface border border-hairline p-6 flex flex-col"
                >
                  <span className="editorial-serif text-3xl text-brand mb-2">
                    {m.year}
                  </span>
                  <h3 className="text-base font-bold text-ink mb-2">{m.title}</h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
