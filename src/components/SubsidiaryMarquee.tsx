import Link from "next/link";
import Image from "next/image";
import {
  PARTNERS_ROW_TECH,
  PARTNERS_ROW_CLIENTS,
  type PartnerBrand,
} from "@/data/corporate";

function PartnerTile({ partner }: { partner: PartnerBrand }) {
  return (
    <Link
      href="/about#partners"
      title={`${partner.name} — ${partner.category}`}
      className="group flex-shrink-0 h-16 px-5 rounded-xl bg-white border border-black/8 hover:border-[#FB5802] shadow-2xs flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
    >
      {partner.logo ? (
        <div
          className={`relative ${
            partner.logo.endsWith("educlouds.png") ? "w-14 h-12" : "w-36 h-11"
          }`}
        >
          <Image
            src={partner.logo}
            alt={`${partner.name} logo`}
            fill
            unoptimized
            className="object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </div>
      ) : (
        <span className="text-xs font-bold text-[#17171A] whitespace-nowrap">
          {partner.name}
        </span>
      )}
    </Link>
  );
}

export default function SubsidiaryMarquee() {
  const techTrack = [...PARTNERS_ROW_TECH, ...PARTNERS_ROW_TECH];
  const clientTrack = [...PARTNERS_ROW_CLIENTS, ...PARTNERS_ROW_CLIENTS];

  return (
    <section
      aria-label="BEMS GROUP Trusted Partners, Technical Alliances & Institutional Clients"
      className="py-12 border-y border-hairline bg-surface/60"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-center sm:text-left">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Trusted Partners, Technical Alliances &amp; Clients Since 2004
          </p>
        </div>
        <Link
          href="/about#partners"
          className="text-xs font-semibold text-brand hover:underline"
        >
          View all partners &amp; institutional credentials →
        </Link>
      </div>

      {/* Row 1: Technical, Banking & Global Collaborations */}
      <div className="marquee-mask overflow-hidden mb-3.5">
        <div className="marquee-track items-center gap-4 px-4">
          {techTrack.map((partner, idx) => (
            <PartnerTile key={`tech-${partner.name}-${idx}`} partner={partner} />
          ))}
        </div>
      </div>

      {/* Row 2: Institutional Clients & Innovation Networks (Reverse Flow) */}
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track-reverse items-center gap-4 px-4">
          {clientTrack.map((partner, idx) => (
            <PartnerTile
              key={`client-${partner.name}-${idx}`}
              partner={partner}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
