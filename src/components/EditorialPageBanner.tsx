import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

interface EditorialPageBannerProps {
  breadcrumb: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}

export default function EditorialPageBanner({
  breadcrumb,
  eyebrow,
  title,
  description,
  children,
}: EditorialPageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#111113] border-b border-white/10 pt-10 pb-14 md:pt-14 md:pb-20">
      {/* Moody Twilight Architectural Glass Wallpaper */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src="/wallpapers/executive-banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55 scale-[1.02]"
        />
        {/* Executive charcoal left-to-right readability veil */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(14,14,17,0.94) 0%, rgba(14,14,17,0.82) 52%, rgba(14,14,17,0.48) 100%)",
          }}
        />
        {/* Subtle bottom-to-top anchor fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-[#111113]/55" />
        {/* Warm BEMS Orange architectural rim glow */}
        <div
          className="absolute -bottom-24 right-[-6%] w-[460px] h-[340px] rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(251,88,2,0.85) 0%, rgba(251,88,2,0) 70%)",
          }}
        />
        {/* Faint coordinate grid sheen */}
        <div className="absolute inset-0 bg-arch-grid-dark opacity-30" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-center gap-2 text-xs text-white/60 mb-6">
          <Link href="/" className="hover:text-[#FF8A4C] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-white font-medium">{breadcrumb}</span>
        </nav>

        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7A33] mb-3">
            {eyebrow}
          </p>
          <h1 className="editorial-h1 text-[34px] sm:text-[60px] text-[#F5F4F0] mb-4 sm:mb-5">
            {title}
          </h1>
          <p className="text-[15px] sm:text-[18.5px] text-white/75 leading-[1.6] max-w-3xl mx-auto">
            {description}
          </p>
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
