"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AnimatedCounter from "@/components/AnimatedCounter";

const SCENE_DURATION_MS = 10000;

const HERO_SCENES = [
  {
    id: "infrastructure",
    src: "/wallpapers/hero-skyline.jpg",
    alt: "Pan-African commercial waterfront skyline and suspension bridge at golden hour",
    delay: "0s",
    typedLine: "Design & Build Infrastructure, Real Estate & Logistics",
  },
  {
    id: "technology",
    src: "/wallpapers/hero-tech.jpg",
    alt: "Modern glass-and-steel African technology innovation hub overlooking the city at dusk",
    delay: "-6.5s",
    typedLine: "Enterprise Software, GovTech (SmartIRS), Telecoms & AI",
  },
  {
    id: "energy-agri",
    src: "/wallpapers/hero-energy-agri.jpg",
    alt: "Precision-irrigated African farmland, agribusiness silos, and clean solar energy arrays at sunset",
    delay: "-13s",
    typedLine: "Precision Agribusiness, Petroleum Supply & Clean Solar",
  },
];

const GROUP_METRICS = [
  { value: "2004", label: "Founded in Nigeria" },
  { value: "11", label: "Operating Subsidiaries" },
  { value: "12", label: "Service Verticals" },
  { value: "500+", label: "Satisfied Clients" },
  { value: "12+", label: "Awards & Honors", href: "/about#awards" },
];

export default function HeroEditorial() {
  const [activeScene, setActiveScene] = useState(0);
  const [typedText, setTypedText] = useState("");
  const typedRef = useRef("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const target = HERO_SCENES[activeScene].typedLine;
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeoutId = setTimeout(() => {
        if (cancelled) return;
        typedRef.current = target;
        setTypedText(target);
      }, 0);
      return () => {
        cancelled = true;
        clearTimeout(timeoutId);
      };
    }

    let deleting =
      typedRef.current.length > 0 && !target.startsWith(typedRef.current);

    const tick = () => {
      if (cancelled) return;
      const current = typedRef.current;

      if (deleting) {
        const next = current.slice(0, -1);
        typedRef.current = next;
        setTypedText(next);
        if (next.length === 0) {
          deleting = false;
          timeoutId = setTimeout(tick, 140);
        } else {
          timeoutId = setTimeout(tick, 18);
        }
      } else if (current.length < target.length) {
        const next = target.slice(0, current.length + 1);
        typedRef.current = next;
        setTypedText(next);
        timeoutId = setTimeout(tick, 36);
      }
    };

    timeoutId = setTimeout(tick, 120);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [activeScene]);

  return (
    <section className="relative overflow-hidden bg-[#111113] border-b border-hairline dark:border-white/10 lg:min-h-[min(860px,100svh)] pt-22 pb-6 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12 flex flex-col justify-between">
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
              className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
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
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-4 md:py-10">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="hero-rise inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/18 text-[11px] sm:text-xs font-medium text-white/90 mb-5 sm:mb-7 shadow-lg"
            style={{ animationDelay: "40ms" }}
          >
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span>Diversified African Conglomerate &middot; Since 2004</span>
          </div>

          <h1 className="editorial-h1 text-[36px] sm:text-[62px] lg:text-[76px] text-[#F7F6F2] mb-4 sm:mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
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
            className="hero-rise text-[15px] sm:text-[19px] text-white/85 leading-[1.55] sm:leading-[1.58] max-w-2xl mx-auto mb-6 sm:mb-9 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
            style={{ animationDelay: "340ms" }}
          >
            BEMS GROUP is an indigenous, technology-driven conglomerate delivering
            coordinated solutions across ICT, Construction, Agribusiness, Energy,
            Logistics, Education, Real Estate, and Media.
          </p>

          <div
            className="hero-rise grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-5 sm:mb-6 max-w-md sm:max-w-none mx-auto"
            style={{ animationDelay: "430ms" }}
          >
            <Link
              href="/contact"
              className="col-span-2 sm:col-span-1 btn-accent !px-4 sm:!px-5 !text-[13px] sm:!text-sm shadow-[0_12px_32px_-8px_rgba(251,88,2,0.55)]"
            >
              <span>Start a conversation</span>
              <span>→</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-1.5 h-[44px] px-3 sm:px-5 rounded-[10px] bg-white/12 hover:bg-white/22 text-white border border-white/25 text-[12.5px] sm:text-sm font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Explore services</span>
            </Link>
            <Link
              href="/subsidiaries"
              className="inline-flex items-center justify-center gap-1.5 h-[44px] px-3 sm:px-5 rounded-[10px] bg-black/35 hover:bg-black/55 text-white border border-white/20 text-[12.5px] sm:text-sm font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>11 subsidiaries</span>
            </Link>
          </div>

          <div
            aria-live="polite"
            className="hero-rise min-h-[46px] sm:min-h-[28px] flex flex-col sm:flex-row items-center justify-center gap-x-2.5 gap-y-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/80 px-1"
            style={{ animationDelay: "500ms" }}
          >
            <span className="text-[#FF8A4C]">Innovative &bull; Timely &bull; Dependable</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="text-white/95 tracking-[0.04em] sm:tracking-[0.12em] text-center max-w-full">
              {typedText}
              <span aria-hidden="true" className="typewriter-cursor" />
            </span>
          </div>
        </div>
      </div>

      {/* Anchored Glassmorphic Architectural KPI Bar */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div
          className="hero-rise rounded-[20px] bg-black/55 backdrop-blur-xl border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] overflow-hidden"
          style={{ animationDelay: "560ms" }}
        >
          <div className="px-4 sm:px-5 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px]">
            <span className="font-medium text-white/80 tracking-wide whitespace-nowrap">
              BEMS GROUP &middot; Multi-Sector Holding
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#FF8A4C] whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FB5802]" />
              20+ Years of Excellence
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-white/10">
            {GROUP_METRICS.map((m, idx) =>
              m.href ? (
                <Link
                  key={m.label}
                  href={m.href}
                  className="col-span-2 sm:col-span-1 px-4 sm:px-5 py-3.5 sm:py-5 border-t sm:border-t-0 sm:border-l border-white/10 flex sm:block items-center justify-between text-left hover:bg-white/5 transition-colors group"
                >
                  <p className="editorial-serif text-2xl sm:text-3xl text-white leading-none group-hover:text-[#FF8A4C] transition-colors">
                    <AnimatedCounter value={m.value} />
                  </p>
                  <p className="text-[11px] text-white/70 sm:mt-1.5 leading-snug group-hover:text-white transition-colors">
                    {m.label} &rarr;
                  </p>
                </Link>
              ) : (
                <div
                  key={m.label}
                  className={`px-4 sm:px-5 py-3.5 sm:py-5 text-left ${
                    idx > 0 ? "sm:border-l border-white/10" : ""
                  } ${idx % 2 === 1 ? "border-l border-white/10" : ""} ${
                    idx >= 2 ? "border-t sm:border-t-0 border-white/10" : ""
                  }`}
                >
                  <p className="editorial-serif text-2xl sm:text-3xl text-white leading-none">
                    <AnimatedCounter value={m.value} />
                  </p>
                  <p className="text-[11px] text-white/70 mt-1.5 leading-snug">
                    {m.label}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
