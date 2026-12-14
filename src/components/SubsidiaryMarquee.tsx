import Link from "next/link";
import Image from "next/image";
import { SUBSIDIARIES } from "@/data/subsidiaries";

const MARQUEE_BRANDS = [
  ...SUBSIDIARIES.filter((s) => Boolean(s.logo)).map((s) => ({
    name: s.name,
    logo: s.logo as string,
    orientation: s.logoOrientation ?? "square",
    href: `/subsidiaries?company=${s.slug}`,
  })),
  {
    name: "EduClouds",
    logo: "/logos/educlouds.png",
    orientation: "square" as const,
    href: "/subsidiaries?company=bemssoft-hub",
  },
];

export default function SubsidiaryMarquee() {
  const doubled = [...MARQUEE_BRANDS, ...MARQUEE_BRANDS];

  return (
    <section
      aria-label="BEMS GROUP Operating Companies"
      className="py-10 border-y border-hairline bg-surface/60"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex items-center justify-between gap-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
          Operating Companies &amp; Flagship Brands
        </p>
        <Link
          href="/subsidiaries"
          className="text-xs font-semibold text-brand hover:underline"
        >
          Explore all {SUBSIDIARIES.length} subsidiaries →
        </Link>
      </div>

      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track items-center gap-4 px-4">
          {doubled.map((brand, idx) => (
            <Link
              key={`${brand.name}-${idx}`}
              href={brand.href}
              className="group flex-shrink-0 h-16 px-5 rounded-xl bg-white border border-black/8 hover:border-[#FB5802] shadow-2xs flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              title={`Explore ${brand.name}`}
            >
              <div
                className={`relative ${
                  brand.orientation === "wide" ? "w-32 h-10" : "w-14 h-12"
                }`}
              >
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  fill
                  unoptimized
                  className="object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
