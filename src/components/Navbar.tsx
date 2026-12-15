"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import {
  SERVICE_NAV_ITEMS,
  SERVICE_PRACTICE_GROUPS,
  type ServiceNavItem,
} from "@/data/services";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [previewServiceId, setPreviewServiceId] = useState(
    SERVICE_NAV_ITEMS[0].id
  );
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openServices = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const closeAll = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setServicesOpen(false);
    setMobileOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const activeService: ServiceNavItem =
    SERVICE_NAV_ITEMS.find((s) => s.id === previewServiceId) ??
    SERVICE_NAV_ITEMS[0];

  const navLinkClass = (href: string, highlighted = false) =>
    `relative px-3 py-1.5 text-[14px] font-medium tracking-[-0.005em] whitespace-nowrap transition-colors duration-150 ${
      isActive(href) || highlighted
        ? "text-brand"
        : "text-ink-secondary hover:text-ink"
    }`;

  return (
    <>
      {servicesOpen && (
        <div
          className="hidden lg:block fixed inset-0 top-16 bg-black/25 dark:bg-black/50 backdrop-blur-[2px] z-40"
          onMouseEnter={scheduleClose}
          onClick={closeAll}
          aria-hidden="true"
        />
      )}

      <header
        className="fixed top-0 left-0 right-0 z-50 bg-page/95 backdrop-blur-md border-b border-hairline transition-colors duration-200"
        onMouseLeave={scheduleClose}
      >
        <ScrollProgressBar />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Single-line Brand Lockup (fixes desktop wrap from Framer prototype) */}
            <Link
              href="/"
              onClick={closeAll}
              className="flex items-center gap-2.5 flex-shrink-0 group"
            >
              <div className="relative w-8 h-8 rounded-[8px] bg-white border border-hairline flex items-center justify-center p-0.5 overflow-hidden shadow-2xs">
                <Image
                  src="/logo_bems5.png"
                  alt="BEMS GROUP Logo"
                  fill
                  unoptimized
                  className="object-contain p-0.5"
                  priority
                />
              </div>
              <span className="editorial-serif text-[21px] leading-none tracking-[-0.02em] text-ink whitespace-nowrap">
                Bems Group
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1"
            >
              <Link
                href="/"
                onMouseEnter={() => setServicesOpen(false)}
                onClick={closeAll}
                className={navLinkClass("/")}
              >
                Home
              </Link>
              <Link
                href="/about"
                onMouseEnter={() => setServicesOpen(false)}
                onClick={closeAll}
                className={navLinkClass("/about")}
              >
                About us
              </Link>

              {/* Services Hover Trigger */}
              <div
                className="relative"
                onMouseEnter={openServices}
                onFocus={openServices}
              >
                <Link
                  href="/services"
                  onClick={closeAll}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 ${navLinkClass(
                    "/services",
                    servicesOpen
                  )}`}
                >
                  <span>Services</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesOpen ? "rotate-180 text-brand" : "opacity-70"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </Link>
              </div>

              {/* Subsidiaries — Direct Link (No Dropdown per instruction) */}
              <Link
                href="/subsidiaries"
                onMouseEnter={() => setServicesOpen(false)}
                onClick={closeAll}
                className={navLinkClass("/subsidiaries")}
              >
                Subsidiaries
              </Link>

              <Link
                href="/projects"
                onMouseEnter={() => setServicesOpen(false)}
                onClick={closeAll}
                className={navLinkClass("/projects")}
              >
                Projects
              </Link>

              <Link
                href="/testimonials"
                onMouseEnter={() => setServicesOpen(false)}
                onClick={closeAll}
                className={navLinkClass("/testimonials")}
              >
                Testimonials
              </Link>

              <Link
                href="/faq"
                onMouseEnter={() => setServicesOpen(false)}
                onClick={closeAll}
                className={navLinkClass("/faq")}
              >
                FAQ
              </Link>
            </nav>

            {/* Right Controls: Theme Toggle + Contact CTA */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="w-10 h-10 rounded-[10px] bg-elevated border border-hairline hover:border-brand text-ink flex items-center justify-center transition-all duration-150 cursor-pointer"
              >
                {theme === "dark" ? (
                  <svg
                    className="w-4 h-4 text-brand"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                )}
              </button>

              <Link
                href="/contact"
                onMouseEnter={() => setServicesOpen(false)}
                onClick={closeAll}
                className="hidden sm:inline-flex btn-primary !h-10 !px-4 !text-[13.5px]"
              >
                Contact us
              </Link>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-label="Toggle mobile menu"
                className="lg:hidden h-10 px-3 rounded-[10px] bg-cta text-cta-text text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {mobileOpen ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
                <span>{mobileOpen ? "Close" : "Menu"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── DESKTOP SERVICES MEGA-MENU ─────────────────────────────── */}
        {servicesOpen && (
          <div
            onMouseEnter={openServices}
            onMouseLeave={scheduleClose}
            className="hidden lg:block w-full bg-page border-t border-hairline shadow-[0_28px_60px_-15px_rgba(0,0,0,0.18)] animate-fadeIn"
          >
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
              <div className="grid grid-cols-12 gap-8">
                {/* 3 Practice Columns */}
                <div className="col-span-8">
                  <div className="flex items-baseline justify-between pb-4 mb-5 border-b border-hairline">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand mb-1">
                        Multi-Sector Capabilities
                      </p>
                      <h3 className="editorial-serif text-2xl text-ink">
                        All 12 BEMS Group Service Verticals
                      </h3>
                    </div>
                    <Link
                      href="/services"
                      onClick={closeAll}
                      className="text-xs font-semibold text-ink hover:text-brand inline-flex items-center gap-1 transition-colors"
                    >
                      <span>All services</span>
                      <span>→</span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    {SERVICE_PRACTICE_GROUPS.map((group) => {
                      const items = SERVICE_NAV_ITEMS.filter(
                        (svc) => svc.group === group
                      );
                      return (
                        <div key={group}>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted pb-2 mb-2 border-b border-hairline">
                            {group}
                          </p>
                          <ul className="space-y-1">
                            {items.map((svc) => {
                              const active = previewServiceId === svc.id;
                              return (
                                <li key={svc.id}>
                                  <Link
                                    href={`/services/${svc.id}`}
                                    onMouseEnter={() => setPreviewServiceId(svc.id)}
                                    onClick={closeAll}
                                    className={`block px-2.5 py-2 -mx-2.5 rounded-lg border-l-2 transition-all ${
                                      active
                                        ? "border-brand bg-surface text-ink"
                                        : "border-transparent hover:border-brand hover:bg-surface/70"
                                    }`}
                                  >
                                    <p className="text-[13px] font-semibold text-ink leading-snug">
                                      {svc.title}
                                    </p>
                                    <p className="text-[11px] text-ink-muted leading-snug mt-0.5 line-clamp-1">
                                      {svc.shortSubtitle}
                                    </p>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Editorial Spotlight */}
                <div className="col-span-4 rounded-2xl bg-surface border border-hairline overflow-hidden flex flex-col justify-between">
                  <div className="relative h-40 fluted-backdrop p-3 flex items-end">
                    <div className="fluted-glass-overlay" />
                    <div className="relative z-10 w-full h-full rounded-xl overflow-hidden border border-white/25 shadow-lg">
                      <Image
                        key={activeService.id}
                        src={activeService.previewImage}
                        alt={activeService.title}
                        fill
                        sizes="360px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand mb-1">
                        {activeService.group}
                      </p>
                      <h4 className="editorial-serif text-xl text-ink mb-2">
                        {activeService.title}
                      </h4>
                      <p className="text-xs text-ink-secondary leading-relaxed mb-4">
                        {activeService.summary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs">
                      <Link
                        href={`/services/${activeService.id}`}
                        onClick={closeAll}
                        className="font-semibold text-brand hover:underline"
                      >
                        Explore service →
                      </Link>
                      <Link
                        href={`/subsidiaries?company=${activeService.subsidiarySlug}`}
                        onClick={closeAll}
                        className="text-ink-muted hover:text-ink transition-colors truncate max-w-[140px]"
                      >
                        {activeService.subsidiaryName}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-page overflow-y-auto px-5 pt-6 pb-24 animate-fadeIn">
          <div className="space-y-1">
            {[
              { label: "Home", href: "/" },
              { label: "About us", href: "/about" },
              { label: "Awards & Honors", href: "/about#awards" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className={`block py-3 text-lg editorial-serif border-b border-hairline ${
                  isActive(item.href) ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile Services Accordion */}
            <div className="border-b border-hairline">
              <div className="flex items-center justify-between">
                <Link
                  href="/services"
                  onClick={closeAll}
                  className={`flex-1 py-3.5 text-lg editorial-serif ${
                    isActive("/services") ? "text-brand" : "text-ink"
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-label="Toggle services list"
                  className="p-2 text-ink-muted"
                >
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180 text-brand" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="pb-3 pl-3 space-y-1 border-l-2 border-brand/40 ml-1">
                  {SERVICE_NAV_ITEMS.map((svc) => (
                    <Link
                      key={svc.id}
                      href={`/services/${svc.id}`}
                      onClick={closeAll}
                      className="block py-2 text-sm text-ink-secondary hover:text-brand"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: "Subsidiaries", href: "/subsidiaries" },
              { label: "Projects", href: "/projects" },
              { label: "Testimonials", href: "/testimonials" },
              { label: "FAQ", href: "/faq" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className={`block py-3.5 text-lg editorial-serif border-b border-hairline ${
                  isActive(item.href) ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-6">
              <Link
                href="/contact"
                onClick={closeAll}
                className="btn-accent w-full"
              >
                Contact us →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
