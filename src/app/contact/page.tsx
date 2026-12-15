import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactFormFramer from "@/components/ContactFormFramer";

export const metadata: Metadata = {
  title: "Contact Us | BEMS GROUP",
  description:
    "Connect with BEMS GROUP operational headquarters in Umuahia and offices across Abuja, Okigwe, and Accra for service quotes, project proposals, and strategic partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24 pb-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
          <nav className="flex items-center justify-center gap-2 text-xs text-ink-muted mb-6">
            <Link href="/" className="hover:text-brand transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-ink font-medium">Contact us</span>
          </nav>

          {/* Centered Editorial Page Header */}
          <div className="max-w-3xl mx-auto text-center mb-12 md:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Get In Touch
            </p>
            <h1 className="editorial-h1 text-[42px] sm:text-[56px] text-ink mb-4">
              Tell us about your{" "}
              <span className="italic text-brand">project.</span>
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-ink-secondary leading-relaxed">
              Reach out for a tailored proposal, enterprise partnership, or direct
              connection with any of our eleven operating subsidiaries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Split Info (matching Framer's editorial Contact split) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-5 text-sm">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:Info@thebemsgroup.com"
                    className="editorial-serif text-2xl text-ink hover:text-brand transition-colors break-all"
                  >
                    Info@thebemsgroup.com
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-1">
                    Phone
                  </p>
                  <div className="space-y-1">
                    <a
                      href="tel:+2348037447068"
                      className="block editorial-serif text-2xl text-ink hover:text-brand transition-colors"
                    >
                      +234 803 744 7068
                    </a>
                    <a
                      href="tel:+2348069991362"
                      className="block text-base font-semibold text-ink-secondary hover:text-brand transition-colors"
                    >
                      +234 806 999 1362
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-1">
                    Operational Headquarters
                  </p>
                  <p className="text-ink-secondary leading-relaxed">
                    3 Bende Road, Along Finbarr&apos;s Junction, Umuahia, Abia State, Nigeria
                  </p>
                  <p className="text-xs font-medium text-brand mt-1.5">
                    Abuja &bull; Umuahia &bull; Okigwe &bull; Accra (Nigeria, Ghana &amp; Dubai)
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    Monday – Friday &middot; 8:00 AM – 5:00 PM (WAT)
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-[16px] bg-surface border border-hairline">
                <p className="text-xs font-semibold text-ink mb-1">
                  Have a quick question first?
                </p>
                <p className="text-xs text-ink-secondary mb-3">
                  Browse answers on industries served, partnerships, training, and privacy.
                </p>
                <Link
                  href="/faq"
                  className="text-xs font-semibold text-brand hover:underline"
                >
                  Visit FAQ page →
                </Link>
              </div>
            </div>

            {/* Right Editorial Form Card */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-[22px] bg-surface border border-hairline p-10 text-sm text-ink-muted">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactFormFramer />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
