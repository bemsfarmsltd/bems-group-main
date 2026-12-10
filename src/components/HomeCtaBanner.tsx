import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function HomeCtaBanner() {
  return (
    <section className="py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[24px] bg-surface border border-hairline overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 sm:p-12 md:p-14 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Partner With BEMS GROUP
              </p>
              <h2 className="editorial-h2 text-[36px] sm:text-[50px] text-ink mb-5">
                Ready to build the future{" "}
                <span className="italic text-brand">together?</span>
              </h2>
              <p className="text-[15.5px] text-ink-secondary leading-relaxed max-w-xl mb-8">
                Partner with BEMS GROUP and our ten operating subsidiaries to deliver
                technology-driven, sustainable solutions for enterprises, institutions,
                and communities across Africa.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-accent">
                  <span>Get in touch</span>
                  <span>→</span>
                </Link>
                <Link href="/subsidiaries" className="btn-secondary">
                  <span>Explore subsidiaries</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 fluted-backdrop p-6 sm:p-8 flex items-center justify-center min-h-[260px]">
              <div className="fluted-glass-overlay" />
              <div className="relative z-10 w-full h-full min-h-[240px] rounded-[16px] overflow-hidden border border-white/25 shadow-2xl">
                <Image
                  src="/project_green_city.png"
                  alt="BEMS GROUP Sustainable Infrastructure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF8A4C]">
                    Pan-African Execution
                  </p>
                  <p className="editorial-serif text-xl mt-0.5">
                    10 Subsidiaries &middot; 12 Service Verticals
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
