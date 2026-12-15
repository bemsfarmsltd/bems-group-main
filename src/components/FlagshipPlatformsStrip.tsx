import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import TopoNetworkBackdrop from "@/components/TopoNetworkBackdrop";
import SpotlightCard from "@/components/SpotlightCard";

const PLATFORMS = [
  {
    name: "EduClouds",
    category: "Education Management Software",
    subsidiary: "BemsSoft Hub Ltd",
    description:
      "Comprehensive school and institutional management software streamlining academic operations, records, and modern learning workflows.",
    href: "/subsidiaries?company=bemssoft-hub",
    externalUrl: "https://educlouds.app",
    externalLabel: "educlouds.app",
    backdrop: "fluted-backdrop-warm",
    logo: "/logos/educlouds.png",
  },
  {
    name: "PetroSwift",
    category: "Digital Energy Platform",
    subsidiary: "Zi-Bems Oil Ltd",
    description:
      "Intuitive fuel and energy ordering app offering flexible payment options, transparent pricing, account control, and live delivery tracking.",
    href: "/subsidiaries?company=zi-bems-oil",
    backdrop: "fluted-backdrop",
    image: "/images/petroleum-depot.jpg",
  },
  {
    name: "SmartAIRS (SmartIRS)",
    category: "GovTech & IGR Platform",
    subsidiary: "SmartAIRS Gov Technologies Ltd",
    description:
      "Digital tax and Internally Generated Revenue (IGR) platform (SmartIRS) powering state collections across Edo (Smarteirs), Abia (SmartAirs), and Imo (SmartIIRS) via web, USSD, POS terminals, and NFC cards.",
    href: "/subsidiaries?company=smartairs-gov",
    externalUrl: "https://www.smartairs.tax",
    externalLabel: "smartairs.tax",
    backdrop: "fluted-backdrop-slate",
    image: "/project_smartairs.png",
  },
];

export default function FlagshipPlatformsStrip() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <TopoNetworkBackdrop variant="grid" />
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center text-center gap-5 mb-14">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Proprietary Digital Ecosystem
            </p>
            <h2 className="editorial-h2 text-[36px] sm:text-[48px] text-ink">
              Platforms, infrastructure, and services built by one group.
            </h2>
          </div>
          <Link
            href="/subsidiaries?company=bemssoft-hub"
            className="text-sm font-medium text-ink hover:text-brand border-b border-hairline-strong hover:border-brand pb-0.5 inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Explore flagship products</span>
            <span>→</span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLATFORMS.map((item, idx) => (
            <Reveal key={item.name} delayMs={idx * 90}>
              <SpotlightCard className="group h-full rounded-[20px] bg-surface border border-hairline hover:border-brand/40 p-4 transition-all duration-300 hover:-translate-y-1">
                {/* Fluted Glass Stage */}
                <div
                  className={`${item.backdrop} rounded-[14px] h-56 p-5 flex items-center justify-center mb-5`}
                >
                  <div className="fluted-glass-overlay" />
                  {item.logo ? (
                    <div className="relative z-10 w-40 h-40 rounded-2xl bg-white p-4 shadow-xl border border-white/60 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                      <div className="relative w-full h-full">
                        <Image
                          src={item.logo}
                          alt={`${item.name} logo`}
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10 w-full h-full rounded-xl overflow-hidden border border-white/25 shadow-xl">
                      <Image
                        src={item.image as string}
                        alt={item.name}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                </div>

                {/* Copy */}
                <div className="px-2 pb-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                        {item.category}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {item.subsidiary}
                      </span>
                    </div>
                    <h3 className="editorial-serif text-[26px] text-ink leading-tight mb-2.5 group-hover:text-brand transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-hairline flex items-center justify-between text-xs font-semibold">
                    <Link
                      href={item.href}
                      className="text-ink hover:text-brand transition-colors"
                    >
                      Learn more →
                    </Link>
                    {item.externalUrl && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand hover:underline"
                      >
                        {item.externalLabel} ↗
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
