import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function HomeCtaBanner() {
  return (
    <section className="py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-[24px] bg-[#111113] border border-hairline dark:border-white/10 overflow-hidden shadow-[0_28px_70px_-24px_rgba(0,0,0,0.45)]">
            {/* Full-Bleed Moody Architectural Glass & Horizon Wallpaper */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <Image
                src="/wallpapers/executive-banner.jpg"
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1240px"
                className="object-cover object-right opacity-65 scale-[1.02]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(100deg, rgba(14,14,17,0.95) 0%, rgba(14,14,17,0.84) 50%, rgba(14,14,17,0.42) 100%)",
                }}
              />
              <div
                className="absolute -bottom-24 right-[-8%] w-[480px] h-[360px] rounded-full blur-3xl opacity-35"
                style={{
                  background:
                    "radial-gradient(circle, rgba(251,88,2,0.9) 0%, rgba(251,88,2,0) 70%)",
                }}
              />
              <div className="absolute inset-0 bg-arch-grid-dark opacity-25" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-6 sm:p-12 md:p-14 flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7A33] mb-3">
                  Partner With BEMS GROUP
                </p>
                <h2 className="editorial-h2 text-[32px] sm:text-[50px] text-[#F5F4F0] mb-4 sm:mb-5">
                  Ready to build the future{" "}
                  <span className="italic text-[#FF7A33]">together?</span>
                </h2>
                <p className="text-[15.5px] text-white/75 leading-relaxed max-w-xl mb-8">
                  Partner with BEMS GROUP and our eleven operating subsidiaries to deliver
                  technology-driven, sustainable solutions for enterprises, institutions,
                  and communities across Africa.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/contact" className="btn-accent">
                    <span>Get in touch</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href="/subsidiaries"
                    className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[10px] bg-white/10 hover:bg-white/18 text-white border border-white/20 text-sm font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Explore subsidiaries</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:pr-10 flex items-center justify-center lg:justify-end">
                <div className="w-full max-w-sm rounded-[18px] bg-black/55 backdrop-blur-xl border border-white/15 p-5 shadow-2xl">
                  <div className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden border border-white/15 mb-4">
                    <Image
                      src="/images/abuja-towers.jpg"
                      alt="BEMS GROUP Infrastructure & Commercial Development"
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand text-white text-[10px] font-semibold uppercase tracking-wider">
                      Since 2004
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF8A4C]">
                    Pan-African Execution
                  </p>
                  <p className="editorial-serif text-xl text-white mt-0.5">
                    11 Subsidiaries &middot; 12 Service Verticals
                  </p>
                  <p className="text-xs text-white/65 mt-1.5 leading-relaxed">
                    Coordinated enterprise delivery across ICT, Energy, Construction,
                    Agribusiness, Education, and Logistics.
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
