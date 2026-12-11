import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy | BEMS GROUP",
  description:
    "How BEMS GROUP collects, encrypts, protects, and respects your personal data and cookie preferences.",
};

const SECTIONS = [
  { id: "responsibility", title: "1. Your Data, Our Responsibility" },
  { id: "collection", title: "2. What Data We Collect" },
  { id: "protection", title: "3. Data Usage & Protection" },
  { id: "rights", title: "4. Controlling Your Data" },
  { id: "cookies", title: "5. Cookies & Tracking Preferences" },
];

export default function PrivacyPage() {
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
            <span className="text-ink font-medium">Privacy &amp; Cookie Policy</span>
          </nav>

          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Data Protection
            </p>
            <h1 className="editorial-h1 text-[42px] sm:text-[56px] text-ink mb-4">
              Privacy &amp; Cookie Policy
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed">
              Data security and privacy are paramount at BEMS GROUP. Here is how we handle
              and safeguard your information transparently.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-[18px] bg-surface border border-hairline p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand mb-4">
                  On This Page
                </p>
                <nav className="space-y-2 text-sm">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block text-ink-secondary hover:text-brand transition-colors py-0.5"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-6 pt-5 border-t border-hairline space-y-2 text-xs">
                  <Link href="/terms" className="block text-brand font-semibold hover:underline">
                    Terms &amp; Conditions →
                  </Link>
                  <Link
                    href="/contact?subject=Data%20Privacy%20Request"
                    className="block text-ink-muted hover:text-ink"
                  >
                    Submit a Data Request →
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-10 text-sm sm:text-[15.5px] text-ink-secondary leading-[1.75]">
              <section id="responsibility" className="scroll-mt-24">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  1. Your Data, Our Responsibility
                </h2>
                <p>
                  We handle your personal data responsibly, solely for enhancing our
                  services, improving user experience, and maintaining transparent
                  communication across BEMS Group and its subsidiaries.
                </p>
              </section>

              <section id="collection" className="scroll-mt-24 pt-8 border-t border-hairline space-y-3">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  2. What Data We Collect
                </h2>
                <div className="space-y-3">
                  <div className="p-5 rounded-[16px] bg-surface border border-hairline">
                    <h3 className="font-semibold text-ink mb-1">Personal Information</h3>
                    <p>Name, email address, and details provided when engaging with our services.</p>
                  </div>
                  <div className="p-5 rounded-[16px] bg-surface border border-hairline">
                    <h3 className="font-semibold text-ink mb-1">Transactional Data</h3>
                    <p>Orders, inquiries, or service history helping us deliver tailored support.</p>
                  </div>
                  <div className="p-5 rounded-[16px] bg-surface border border-hairline">
                    <h3 className="font-semibold text-ink mb-1">Browsing Behavior</h3>
                    <p>Usage analytics collected to improve site functionality and content relevance.</p>
                  </div>
                </div>
              </section>

              <section id="protection" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  3. Data Usage &amp; Protection
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Your data is stored securely with encryption measures and regular audits
                    to ensure its safety.
                  </li>
                  <li>
                    Only authorized personnel adhering to strict data protection standards
                    have access to your information.
                  </li>
                </ul>
              </section>

              <section id="rights" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  4. Controlling Your Data
                </h2>
                <p>
                  You can control your personal information by requesting access,
                  corrections, or deletions at any time. Our team is committed to honoring
                  your data rights promptly.
                </p>
              </section>

              <section id="cookies" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  5. Cookies &amp; Tracking Preferences
                </h2>
                <p className="mb-5">
                  We use cookies to enhance your online experience. Essential cookies help
                  our site operate reliably, while optional preferences (such as your Light
                  or Dark mode theme choice) personalize browsing. You may manage cookie
                  settings in your browser at any time.
                </p>
                <div className="rounded-[16px] bg-surface border border-hairline p-6">
                  <p>
                    For privacy inquiries or data requests, reach out via our{" "}
                    <Link
                      href="/contact?subject=Data%20Privacy%20Inquiry"
                      className="text-brand font-semibold hover:underline"
                    >
                      Contact Us
                    </Link>{" "}
                    page or email{" "}
                    <a
                      href="mailto:info@bemsgroup.com"
                      className="text-brand font-semibold hover:underline"
                    >
                      info@bemsgroup.com
                    </a>
                    .
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
