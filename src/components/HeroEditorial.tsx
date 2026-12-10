import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import AnimatedCounter from "@/components/AnimatedCounter";

const GROUP_METRICS = [
  { value: "2004", label: "Founded in Nigeria" },
  { value: "10", label: "Operating Subsidiaries" },
  { value: "300+", label: "Projects Delivered" },
  { value: "500+", label: "Satisfied Clients" },
  { value: "5", label: "Industry Awards" },
];

export default function HeroEditorial() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Golden-Hour Pan-African Skyline Atmospheric Wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] sm:h-[720px] overflow-hidden select-none"
      >
        <Image
          src="/wallpapers/hero-skyline.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.20] dark:opacity-[0.30] scale-[1.03]"
        />
        {/* Theme-aware atmospheric fade so headline stays razor-sharp and melts cleanly into the page canvas */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--bg-page) 48%, transparent) 0%, color-mix(in srgb, var(--bg-page) 78%, transparent) 55%, var(--bg-page) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 55% at 50% 18%, rgba(251, 88, 2, 0.14), transparent 72%)",
          }}
        />
        <div className="absolute inset-0 bg-arch-grid opacity-[0.28] dark:opacity-[0.22]" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Hero Stack */}
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="hero-rise inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 backdrop-blur-sm border border-hairline text-xs font-medium text-ink-secondary mb-7"
            style={{ animationDelay: "40ms" }}
          >
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span>Diversified African Conglomerate &middot; Since 2004</span>
          </div>

          <h1 className="editorial-h1 text-[44px] sm:text-[60px] lg:text-[74px] text-ink mb-6">
            <span className="hero-mask-line">
              <span className="hero-mask-inner" style={{ animationDelay: "120ms" }}>
                Empowering Growth &amp;
              </span>
            </span>
            <span className="hero-mask-line">
              <span className="hero-mask-inner" style={{ animationDelay: "230ms" }}>
                <span className="italic text-brand">Innovation</span> Across Africa.
              </span>
            </span>
          </h1>

          <p
            className="hero-rise text-[17px] sm:text-[19px] text-ink-secondary leading-[1.55] max-w-2xl mx-auto mb-9"
            style={{ animationDelay: "340ms" }}
          >
            BEMS GROUP is an indigenous, technology-driven conglomerate delivering
            coordinated solutions across ICT, Construction, Agribusiness, Energy,
            Logistics, Education, Real Estate, and Media.
          </p>

          <div
            className="hero-rise flex flex-wrap items-center justify-center gap-3 mb-5"
            style={{ animationDelay: "430ms" }}
          >
            <Link href="/contact" className="btn-accent">
              <span>Start a conversation</span>
              <span>→</span>
            </Link>
            <Link href="/services" className="btn-secondary">
              <span>Explore our services</span>
            </Link>
            <Link href="/subsidiaries" className="btn-secondary">
              <span>View 10 subsidiaries</span>
            </Link>
          </div>

          <p
            className="hero-rise text-xs font-medium uppercase tracking-[0.22em] text-ink-muted"
            style={{ animationDelay: "500ms" }}
          >
            Innovate &middot; Build &middot; Transform
          </p>
        </div>

        {/* Fluted-Glass Editorial Conglomerate Showcase */}
        <Reveal className="mt-14 md:mt-16">
          <div className="fluted-backdrop rounded-[24px] p-4 sm:p-6 md:p-8 border border-hairline shadow-[0_28px_70px_-20px_rgba(0,0,0,0.22)]">
            <div className="fluted-glass-overlay" />

            <div className="relative z-10 rounded-[18px] overflow-hidden bg-[#141416] border border-white/15 shadow-2xl">
              <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full">
                <Image
                  src="/hero_bg.png"
                  alt="BEMS GROUP Pan-African Infrastructure and Enterprise Ecosystem"
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/45 to-transparent" />

                {/* Top Editorial Tag */}
                <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">
                    BEMS GROUP &middot; Multi-Sector Holding
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand text-white text-[11px] font-semibold">
                    20+ Years of Excellence
                  </span>
                </div>

                {/* Bottom Architectural KPI Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 rounded-2xl bg-black/55 backdrop-blur-md border border-white/12 p-4 sm:p-5">
                    {GROUP_METRICS.map((m) => (
                      <div key={m.label} className="text-left">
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
