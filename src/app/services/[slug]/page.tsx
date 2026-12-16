import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeCtaBanner from "@/components/HomeCtaBanner";
import TopoNetworkBackdrop from "@/components/TopoNetworkBackdrop";
import {
  SERVICE_NAV_ITEMS,
  getAllServiceSlugs,
  getServiceBySlug,
} from "@/data/services";
import { SUBSIDIARIES } from "@/data/subsidiaries";

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | BEMS GROUP",
    };
  }

  return {
    title: `${service.title} | BEMS GROUP Services`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const currentIndex = SERVICE_NAV_ITEMS.findIndex((s) => s.id === service.id);
  const prevService =
    SERVICE_NAV_ITEMS[
      (currentIndex - 1 + SERVICE_NAV_ITEMS.length) % SERVICE_NAV_ITEMS.length
    ];
  const nextService =
    SERVICE_NAV_ITEMS[(currentIndex + 1) % SERVICE_NAV_ITEMS.length];

  const operatingSubsidiary = SUBSIDIARIES.find(
    (s) => s.slug === service.subsidiarySlug
  );
  const otherServices = SERVICE_NAV_ITEMS.filter((s) => s.id !== service.id);

  const contactHref = `/contact?subsidiary=${encodeURIComponent(
    service.subsidiarySlug
  )}&subject=${encodeURIComponent(`Service Inquiry: ${service.title}`)}`;

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-16">
        {/* Editorial Hero Band */}
        <section className="relative overflow-hidden bg-[#111113] text-white border-b border-hairline">
          <div className="absolute inset-0 pointer-events-none">
            <Image
              src={service.heroBackdropImage ?? service.previewImage}
              alt={service.title}
              fill
              priority
              sizes="100vw"
              className={`object-cover opacity-65 ${
                service.id === "fashion" ? "object-[50%_22%]" : "object-center"
              }`}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(14,14,17,0.58) 0%, rgba(14,14,17,0.44) 48%, rgba(14,14,17,0.84) 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(12,12,15,0.42) 0%, transparent 72%)",
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs text-white/60 mb-6"
            >
              <Link href="/" className="hover:text-[#FF7A33] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/services"
                className="hover:text-[#FF7A33] transition-colors"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-white font-medium">{service.title}</span>
            </nav>

            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF7A33] mb-3">
                {service.group} &bull; Vertical {service.code} / 12
              </p>
              <h1 className="editorial-h1 text-[34px] sm:text-[56px] text-white mb-4">
                {service.title}
              </h1>
              <p className="editorial-serif italic text-xl sm:text-2xl text-white/85 mb-5">
                {service.tagline}
              </p>
              <p className="text-[15.5px] sm:text-[17px] text-white/75 leading-relaxed mb-8">
                {service.summary}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href={contactHref} className="btn-accent">
                  <span>Request a Proposal</span>
                  <span>→</span>
                </Link>
                <Link
                  href={`/subsidiaries?company=${service.subsidiarySlug}`}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[10px] bg-white/10 hover:bg-white/18 text-white border border-white/20 text-sm font-medium backdrop-blur-md transition-all"
                >
                  <span>Lead Subsidiary: {service.subsidiaryName}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & Editorial Preview */}
        <section className="relative overflow-hidden py-16 md:py-24">
          <TopoNetworkBackdrop variant="ecosystem" />
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
              <div className="lg:col-span-6 fluted-backdrop-warm rounded-[22px] p-5 sm:p-6">
                <div className="fluted-glass-overlay" />
                <div className="relative z-10 aspect-[16/10] rounded-[16px] overflow-hidden border border-white/25 shadow-2xl bg-[#141416]">
                  <Image
                    src={service.previewImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Service Overview
                </p>
                <h2 className="editorial-h2 text-[32px] sm:text-[42px] text-ink">
                  What this service covers &amp; how we deliver
                </h2>
                <div className="space-y-4 text-[15.5px] text-ink-secondary leading-[1.7]">
                  {service.overview.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap gap-2">
                  {service.idealFor.map((audience) => (
                    <span
                      key={audience}
                      className="px-3 py-1.5 rounded-full bg-surface border border-hairline text-xs font-medium text-ink-secondary"
                    >
                      {audience}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Deliverables Grid */}
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Core Scope &amp; Capabilities
              </p>
              <h2 className="editorial-h2 text-[32px] sm:text-[44px] text-ink">
                Key deliverables &amp; technical execution
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
              {service.deliverables.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-[20px] bg-surface border border-hairline p-7 hover:border-brand/45 transition-colors"
                >
                  <span className="text-xs font-bold text-brand tabular-nums block mb-2.5">
                    0{idx + 1}
                  </span>
                  <h3 className="editorial-serif text-2xl text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Why BEMS & Operating Subsidiary Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-[22px] bg-surface border border-hairline p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                  Why Choose BEMS GROUP
                </p>
                <h3 className="editorial-serif text-3xl text-ink mb-5">
                  Verified institutional advantage
                </h3>
                <ul className="space-y-3.5">
                  {service.whyBems.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-ink-secondary leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-full bg-brand-soft text-brand flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-[22px] bg-elevated border border-hairline p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand mb-2">
                    Operating Company
                  </p>
                  <h3 className="editorial-serif text-3xl text-ink mb-3">
                    {service.subsidiaryName}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                    {operatingSubsidiary?.summary ?? service.summary}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-hairline">
                  <Link
                    href={`/subsidiaries?company=${service.subsidiarySlug}`}
                    className="btn-primary"
                  >
                    <span>Explore {service.subsidiaryName}</span>
                    <span>→</span>
                  </Link>
                  <Link href={contactHref} className="btn-secondary">
                    <span>Discuss Scope</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Explore Other Services & Prev/Next */}
        <section className="py-16 md:py-20 bg-surface border-y border-hairline">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-10 mb-10 border-b border-hairline">
              <Link
                href={`/services/${prevService.id}`}
                className="text-sm font-semibold text-ink-secondary hover:text-brand transition-colors"
              >
                ← Previous: {prevService.title}
              </Link>
              <Link
                href="/services"
                className="text-xs font-bold uppercase tracking-[0.16em] text-brand hover:underline"
              >
                View All 12 Services
              </Link>
              <Link
                href={`/services/${nextService.id}`}
                className="text-sm font-semibold text-ink-secondary hover:text-brand transition-colors"
              >
                Next: {nextService.title} →
              </Link>
            </div>

            <div className="max-w-3xl mx-auto text-center mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-2">
                Full Multi-Sector Catalog
              </p>
              <h2 className="editorial-h2 text-[28px] sm:text-[36px] text-ink">
                Explore other BEMS GROUP services
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  href={`/services/${item.id}`}
                  className="rounded-[14px] bg-elevated border border-hairline hover:border-brand p-4 transition-all group"
                >
                  <p className="text-[10px] font-bold text-brand tabular-nums mb-1">
                    {item.code} / 12
                  </p>
                  <p className="text-sm font-bold text-ink group-hover:text-brand transition-colors">
                    {item.title}
                  </p>
                  <p className="text-xs text-ink-muted mt-0.5 line-clamp-1">
                    {item.shortSubtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
