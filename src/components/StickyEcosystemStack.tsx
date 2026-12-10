import Link from "next/link";
import Image from "next/image";
import { SUBSIDIARIES } from "@/data/subsidiaries";
import SubsidiaryLogoMark from "@/components/SubsidiaryLogoMark";
import Reveal from "@/components/Reveal";
import TopoNetworkBackdrop from "@/components/TopoNetworkBackdrop";

const BACKDROPS = [
  "fluted-backdrop",
  "fluted-backdrop-slate",
  "fluted-backdrop-warm",
];

export default function StickyEcosystemStack() {
  return (
    <section
      id="ecosystem"
      className="relative py-20 md:py-28 bg-surface/65 border-y border-hairline"
    >
      <TopoNetworkBackdrop variant="ecosystem" />
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Our Ecosystem &middot; 10 Operating Companies
            </p>
            <h2 className="editorial-h2 text-[36px] sm:text-[52px] text-ink">
              A family of specialized industry leaders.
            </h2>
            <p className="text-base text-ink-secondary mt-4 leading-relaxed">
              Scroll through our ten operating subsidiaries—each engineered to lead its
              sector while sharing BEMS GROUP’s standard of innovation and execution.
            </p>
          </div>
          <Link href="/subsidiaries" className="btn-primary self-start md:self-auto">
            <span>Open interactive directory</span>
            <span>→</span>
          </Link>
        </Reveal>

        {/* Sticky Stacking Cards Container */}
        <div className="relative space-y-6 pb-8">
          {SUBSIDIARIES.map((sub, idx) => {
            const topOffset = 82 + idx * 14;
            const backdropClass = BACKDROPS[idx % BACKDROPS.length];

            return (
              <article
                key={sub.slug}
                style={{
                  top: `${topOffset}px`,
                  zIndex: 10 + idx,
                }}
                className="sticky rounded-[22px] bg-elevated border border-hairline shadow-[0_-10px_36px_-12px_rgba(0,0,0,0.12),0_20px_50px_-20px_rgba(0,0,0,0.14)] overflow-hidden transition-transform duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[390px]">
                  {/* Left Visual Stage: Fluted Glass + Real Sector Photography + Official Logo */}
                  <div
                    className={`lg:col-span-6 ${backdropClass} p-5 sm:p-7 flex flex-col justify-between min-h-[260px]`}
                  >
                    <div className="fluted-glass-overlay" />

                    {/* Top index & sector pill */}
                    <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white">
                        {sub.sector}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-brand text-white text-[11px] font-bold tabular-nums">
                        {String(idx + 1).padStart(2, "0")} / 10
                      </span>
                    </div>

                    {/* Framed Real Sector Photography + Crisp Floating Logo Plaque */}
                    <div className="relative z-10 flex-1 min-h-[200px] rounded-[16px] overflow-hidden border border-white/25 shadow-2xl bg-[#141416]">
                      <Image
                        src={sub.heroImage}
                        alt={sub.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                        <SubsidiaryLogoMark
                          logo={sub.logo}
                          logoOrientation={sub.logoOrientation}
                          badgeText={sub.badgeText}
                          name={sub.name}
                          size="sm"
                        />
                        {sub.websiteLabel && (
                          <span className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white">
                            {sub.websiteLabel} ↗
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Editorial Content */}
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between bg-elevated">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand mb-2.5">
                        Subsidiary {String(idx + 1).padStart(2, "0")} &middot;{" "}
                        {sub.navSubtitle}
                      </p>
                      <h3 className="editorial-h2 text-[32px] sm:text-[40px] text-ink mb-3">
                        {sub.name}
                      </h3>
                      <p className="text-sm sm:text-[15.5px] text-ink-secondary leading-relaxed mb-6">
                        {sub.summary}
                      </p>

                      {/* Key Offerings / Products */}
                      <div className="flex flex-wrap gap-2 mb-7">
                        {(sub.flagshipProducts
                          ? sub.flagshipProducts.slice(0, 4).map((p) => p.name)
                          : sub.capabilities.slice(0, 3)
                        ).map((chip) => (
                          <span
                            key={chip}
                            className="px-3 py-1.5 rounded-lg bg-surface border border-hairline text-xs font-medium text-ink-secondary"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href={`/subsidiaries?company=${sub.slug}`}
                        className="btn-primary"
                      >
                        <span>Explore {sub.shortName}</span>
                        <span>→</span>
                      </Link>
                      {sub.websiteUrl ? (
                        <a
                          href={sub.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
                        >
                          <span>Visit {sub.websiteLabel}</span>
                          <span>↗</span>
                        </a>
                      ) : (
                        <Link
                          href={`/services#${sub.relatedServiceId}`}
                          className="text-xs font-medium text-ink-muted hover:text-ink transition-colors"
                        >
                          {sub.relatedServiceLabel} →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
