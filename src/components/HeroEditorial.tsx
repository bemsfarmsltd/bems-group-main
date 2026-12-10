"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AnimatedCounter from "@/components/AnimatedCounter";

const SCENE_DURATION_MS = 6500;

const HERO_SCENES = [
  {
    id: "infrastructure",
    code: "01",
    label: "Infrastructure & Logistics",
    src: "/wallpapers/hero-skyline.jpg",
    alt: "Pan-African commercial waterfront skyline and suspension bridge at golden hour",
    delay: "0s",
  },
  {
    id: "technology",
    code: "02",
    label: "Technology & Innovation",
    src: "/wallpapers/hero-tech.jpg",
    alt: "Modern glass-and-steel African technology innovation hub overlooking the city at dusk",
    delay: "-4.5s",
  },
  {
    id: "energy-agri",
    code: "03",
    label: "Agribusiness & Energy",
    src: "/wallpapers/hero-energy-agri.jpg",
    alt: "Precision-irrigated African farmland, agribusiness silos, and clean solar energy arrays at sunset",
    delay: "-9s",
  },
];

const GROUP_METRICS = [
  { value: "2004", label: "Founded in Nigeria" },
  { value: "10", label: "Operating Subsidiaries" },
  { value: "300+", label: "Projects Delivered" },
  { value: "500+", label: "Satisfied Clients" },
  { value: "5", label: "Industry Awards" },
];

export default function HeroEditorial() {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [activeScene]);

  return (
    <section className="relative overflow-hidden bg-[#111113] border-b border-hairline dark:border-white/10 min-h-[min(860px,100svh)] pt-28 pb-10 md:pt-32 md:pb-12 flex flex-col justify-between">
      {/* 3-Scene Unified Golden-Hour Conglomerate Cross-Fade Reel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {HERO_SCENES.map((scene, idx) => {
          const isCurrent = idx === activeScene;
          return (
            <div
              key={scene.id}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${
                isCurrent ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
              }`}
            >
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                priority={idx === 0}
                loading={idx === 0 ? undefined : "eager"}
                sizes="100vw"
                style={{ animationDelay: scene.delay }}
                className="object-cover object-center hero-kenburns"
              />
            </div>
          );
        })}

        {/* Unified atmospheric lighting scrim — preserves vivid golden-hour depth across all 3 scenes */}
        <div
          className="absolute inset-0 z-[3]"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,14,17,0.74) 0%, rgba(14,14,17,0.50) 42%, rgba(14,14,17,0.34) 68%, rgba(14,14,17,0.88) 100%)",
          }}
        />

        {/* Soft center halo behind typography for crisp readability */}
        <div
          className="absolute inset-0 z-[3]"
          style={{
            background:
              "radial-gradient(ellipse 68% 52% at 50% 40%, rgba(12,12,15,0.52) 0%, rgba(12,12,15,0.08) 100%)",
          }}
        />

        {/* Subtle warm BEMS Orange sunset horizon accent */}
        <div
          className="absolute inset-0 z-[3]"
          style={{
            background:
              "radial-gradient(ellipse 60% 35% at 50% 78%, rgba(251,88,2,0.16) 0%, transparent 72%)",
          }}
        />

        {/* Faint architectural coordinate grid sheen */}
        <div className="absolute inset-0 z-[3] bg-arch-grid-dark opacity-20" />
      </div>

      {/* Centered Editorial Hero Stack (Above the Fold) */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-6 md:py-10">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="hero-rise inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/18 text-xs font-medium text-white/90 mb-7 shadow-lg"
            style={{ animationDelay: "40ms" }}
          >
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span>Diversified African Conglomerate &middot; Since 2004</span>
          </div>

          <h1 className="editorial-h1 text-[44px] sm:text-[62px] lg:text-[76px] text-[#F7F6F2] mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            <span className="hero-mask-line">
              <span className="hero-mask-inner" style={{ animationDelay: "120ms" }}>
                Empowering Growth &amp;
              </span>
            </span>
            <span className="hero-mask-line">
              <span className="hero-mask-inner" style={{ animationDelay: "230ms" }}>
                <span className="italic text-[#FF7A33]">Innovation</span> Across Africa.
              </span>
            </span>
          </h1>

          <p
            className="hero-rise text-[16.5px] sm:text-[19px] text-white/85 leading-[1.58] max-w-2xl mx-auto mb-9 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
            style={{ animationDelay: "340ms" }}
          >
            BEMS GROUP is an indigenous, technology-driven conglomerate delivering
            coordinated solutions across ICT, Construction, Agribusiness, Energy,
            Logistics, Education, Real Estate, and Media.
          </p>

          <div
            className="hero-rise flex flex-wrap items-center justify-center gap-3 mb-6"
            style={{ animationDelay: "430ms" }}
          >
            <Link
              href="/contact"
              className="btn-accent shadow-[0_12px_32px_-8px_rgba(251,88,2,0.55)]"
            >
              <span>Start a conversation</span>
              <span>→</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[10px] bg-white/12 hover:bg-white/22 text-white border border-white/25 text-sm font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Explore our services</span>
            </Link>
            <Link
              href="/subsidiaries"
              className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[10px] bg-black/35 hover:bg-black/55 text-white border border-white/20 text-sm font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>View 10 subsidiaries</span>
            </Link>
          </div>

          <p
            className="hero-rise text-[11px] font-semibold uppercase tracking-[0.26em] text-white/65"
            style={{ animationDelay: "500ms" }}
          >
            Innovate &middot; Build &middot; Transform
          </p>
        </div>
      </div>

      {/* Anchored Glassmorphic Architectural KPI Bar + Interactive 3-Pillar Reel Indicator */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div
          className="hero-rise rounded-[20px] bg-black/55 backdrop-blur-xl border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] overflow-hidden"
          style={{ animationDelay: "560ms" }}
        >
          <div className="px-4 sm:px-5 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px]">
            <span className="font-medium text-white/80 tracking-wide">
              BEMS GROUP &middot; Multi-Sector Holding
            </span>

            {/* Clickable 3-Scene Conglomerate Reel Controls */}
            <div
              role="tablist"
              aria-label="BEMS GROUP sector showcase"
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide"
            >
              {HERO_SCENES.map((scene, idx) => {
                const active = idx === activeScene;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScene(idx)}
                    className={`relative px-2.5 py-1 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer overflow-hidden whitespace-nowrap ${
                      active
                        ? "bg-white/12 text-white"
                        : "text-white/55 hover:text-white/90 hover:bg-white/6"
                    }`}
                  >
                    <span className="text-[#FF8A4C] font-bold mr-1 tabular-nums">
                      {scene.code}
                    </span>
                    <span>{scene.label}</span>
                    {active && (
                      <span
                        key={`prog-${activeScene}`}
                        className="reel-progress-bar absolute left-0 right-0 bottom-0 h-[2px] bg-[#FB5802]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {GROUP_METRICS.map((m) => (
              <div key={m.label} className="px-5 py-4 sm:py-5 text-left">
                <p className="editorial-serif text-2xl sm:text-3xl text-white leading-none">
                  <AnimatedCounter value={m.value} />
                </p>
                <p className="text-[11px] text-white/70 mt-1.5 leading-snug">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
