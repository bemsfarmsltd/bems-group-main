import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-hairline pt-16 pb-10 transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-hairline">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-[8px] bg-white border border-hairline flex items-center justify-center p-0.5 overflow-hidden">
                <Image
                  src="/logo_bems5.png"
                  alt="BEMS GROUP Logo"
                  fill
                  unoptimized
                  className="object-contain p-0.5"
                />
              </div>
              <span className="editorial-serif text-[21px] text-ink whitespace-nowrap">
                Bems Group
              </span>
            </Link>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-xs">
              An indigenous, technology-driven African conglomerate founded in 2004,
              delivering integrated solutions across 11 specialized subsidiaries.
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              Innovative &bull; Timely &bull; Dependable
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { label: "LinkedIn", href: "/contact", short: "in" },
                { label: "X (Twitter)", href: "/contact", short: "X" },
                { label: "Instagram", href: "/contact", short: "IG" },
                { label: "Facebook", href: "/contact", short: "FB" },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={`BEMS Group on ${s.label}`}
                  className="w-9 h-9 rounded-[9px] bg-elevated border border-hairline hover:border-brand hover:text-brand text-ink-secondary text-xs font-semibold flex items-center justify-center transition-colors"
                >
                  {s.short}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 2: Company */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/about" className="hover:text-brand transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/about#awards" className="hover:text-brand transition-colors">
                  Awards &amp; Honors
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-brand transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-brand transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand transition-colors">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/services/technology" className="hover:text-brand transition-colors">
                  Technology Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/oil-gas" className="hover:text-brand transition-colors">
                  Oil &amp; Gas
                </Link>
              </li>
              <li>
                <Link href="/services/construction" className="hover:text-brand transition-colors">
                  Construction
                </Link>
              </li>
              <li>
                <Link href="/services/agriculture" className="hover:text-brand transition-colors">
                  Agribusiness
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-brand font-medium hover:underline">
                  All 12 services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Subsidiaries */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted mb-4">
              Subsidiaries
            </h4>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link
                  href="/subsidiaries?company=bemssoft-hub"
                  className="hover:text-brand transition-colors"
                >
                  BemsSoft Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/subsidiaries?company=bems-institute-of-technology"
                  className="hover:text-brand transition-colors"
                >
                  Bems Institute
                </Link>
              </li>
              <li>
                <Link
                  href="/subsidiaries?company=zi-bems-oil"
                  className="hover:text-brand transition-colors"
                >
                  Zi-Bems Oil Ltd
                </Link>
              </li>
              <li>
                <Link
                  href="/subsidiaries?company=bems-farms"
                  className="hover:text-brand transition-colors"
                >
                  Bems Farms
                </Link>
              </li>
              <li>
                <Link
                  href="/subsidiaries?company=smartairs-gov"
                  className="hover:text-brand transition-colors"
                >
                  SmartAIRS Gov
                </Link>
              </li>
              <li>
                <Link href="/subsidiaries" className="text-brand font-medium hover:underline">
                  All 11 companies →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <a
                  href="mailto:Info@thebemsgroup.com"
                  className="hover:text-brand transition-colors break-all"
                >
                  Info@thebemsgroup.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+2348037447068"
                  className="hover:text-brand transition-colors"
                >
                  +234 803 744 7068
                </a>
              </li>
              <li>
                <a
                  href="tel:+2348069991362"
                  className="hover:text-brand transition-colors"
                >
                  +234 806 999 1362
                </a>
              </li>
              <li className="text-xs text-ink-muted leading-relaxed pt-1">
                3 Bende Road, Along Finbarr&apos;s Junction, Umuahia, Abia State, Nigeria
              </li>
              <li className="text-[11px] font-medium text-ink-secondary pt-0.5">
                Abuja &bull; Umuahia &bull; Okigwe &bull; Accra
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>&copy; {year} BEMS GROUP. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-brand transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-brand transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy#cookies" className="hover:text-brand transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
