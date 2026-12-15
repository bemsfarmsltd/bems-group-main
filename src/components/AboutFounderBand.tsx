import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const CORE_PILLARS = [
  {
    title: "Innovation Driven",
    desc: "Technology-led platforms and modern project execution across every sector.",
  },
  {
    title: "Integrity & Excellence",
    desc: "Ethical governance, transparency, and exacting standards since 2004.",
  },
  {
    title: "Sustainable Impact",
    desc: "Eco-conscious agriculture, green construction, and responsible energy.",
  },
  {
    title: "People Focused",
    desc: "Empowering communities, institutions, and Africa’s next generation of talent.",
  },
];

export default function AboutFounderBand() {
  return (
    <section className="py-20 md:py-28 bg-surface border-y border-hairline">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal>
          <div className="rounded-[24px] bg-elevated border border-hairline overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7 p-6 sm:p-12 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                  Heritage &amp; Leadership
                </p>
                <h2 className="editorial-h2 text-[30px] sm:text-[50px] text-ink mb-5 sm:mb-6">
                  Building solutions.{" "}
                  <span className="italic text-brand">Transforming lives.</span>
                </h2>
                <div className="space-y-4 text-[15px] sm:text-base text-ink-secondary leading-relaxed mb-8">
                  <p>
                    Founded in 2004 by <strong className="text-ink">Dr. Pastra Arinze Etie</strong>{" "}
                    (Fate Institute &amp; Obama Foundation Fellow; co-founder of the Abia State Innovation Network)
                    as Bems Network Ltd, BEMS GROUP has grown into a dynamic indigenous conglomerate operating across Nigeria, Ghana, and Dubai.
                  </p>
                  <p>
                    Guided by our motto — <strong className="text-ink">Innovative &bull; Timely &bull; Dependable</strong> —
                    our 11 specialized subsidiaries span custom software, GovTech, AI education,
                    telecommunications, civil engineering, sustainable agribusiness, energy distribution, and logistics.
                  </p>
                </div>

                {/* Founder Quote */}
                <blockquote className="pl-5 border-l-2 border-brand mb-8">
                  <p className="editorial-serif italic text-xl sm:text-2xl text-ink leading-snug mb-2">
                    &ldquo;Our mission is to empower growth and progress through innovative
                    solutions while building a sustainable future for our communities.&rdquo;
                  </p>
                  <footer className="text-xs font-semibold text-ink-muted">
                    Dr. Pastra Arinze Etie &mdash; Founder &amp; Group Chairman
                  </footer>
                </blockquote>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/about" className="btn-primary">
                  <span>Discover our story</span>
                  <span>→</span>
                </Link>
                <Link href="/subsidiaries" className="btn-secondary">
                  <span>Meet our subsidiaries</span>
                </Link>
              </div>
            </div>

            {/* Right Founder Portrait in Fluted-Glass Editorial Frame */}
            <div className="lg:col-span-5 fluted-backdrop-warm p-6 sm:p-8 flex items-center justify-center">
              <div className="fluted-glass-overlay" />
              <div className="relative z-10 w-full max-w-sm aspect-[4/5] rounded-[18px] overflow-hidden border border-white/30 shadow-2xl bg-[#141416]">
                <Image
                  src="/founder_portrait.png"
                  alt="Dr. Pastra Arinze Etie — Founder and Group Chairman of BEMS GROUP"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-white">
                  <p className="editorial-serif text-xl leading-tight">
                    Dr. Pastra Arinze Etie
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#FF8A4C] font-semibold mt-1">
                    Founder &amp; Group Chairman
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Nested 4 Core Pillars Bar (cleanly structured & proofread) */}
        <Reveal delayMs={80}>
          <div className="rounded-[20px] bg-elevated border border-hairline p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_PILLARS.map((pillar) => (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-brand-soft text-brand flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-ink mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
