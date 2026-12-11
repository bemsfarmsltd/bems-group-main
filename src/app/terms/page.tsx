import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | BEMS GROUP",
  description:
    "Terms and Conditions governing BEMS GROUP’s website, user agreement, intellectual property protection, and applicable Nigerian law.",
};

const SECTIONS = [
  { id: "welcome", title: "Welcome to BEMS Group" },
  { id: "user-agreement", title: "1. User Agreement" },
  { id: "data-privacy", title: "2. Data Collection & Privacy" },
  { id: "ip", title: "3. Intellectual Property Protection" },
  { id: "liability", title: "4. Limitation of Liability" },
  { id: "third-party", title: "5. Third-Party Links" },
  { id: "governing-law", title: "6. Governing Law & Dispute Resolution" },
];

export default function TermsPage() {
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
            <span className="text-ink font-medium">Terms &amp; Conditions</span>
          </nav>

          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Legal &amp; Governance
            </p>
            <h1 className="editorial-h1 text-[42px] sm:text-[56px] text-ink mb-4">
              Terms &amp; Conditions
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed">
              Clear, transparent guidelines crafted to protect your rights, outline our
              responsibilities, and maintain a secure experience across BEMS GROUP.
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
                  <Link href="/privacy" className="block text-brand font-semibold hover:underline">
                    Privacy &amp; Cookie Policy →
                  </Link>
                  <Link href="/contact" className="block text-ink-muted hover:text-ink">
                    Contact Us →
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-10 text-sm sm:text-[15.5px] text-ink-secondary leading-[1.75]">
              <section id="welcome" className="scroll-mt-24">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  Welcome to BEMS Group
                </h2>
                <p>
                  At BEMS Group, we prioritize providing a secure, transparent, and
                  seamless experience for our users. By engaging with our website, you
                  agree to our outlined terms, created to foster a respectful, safe, and
                  valuable environment.
                </p>
              </section>

              <section id="user-agreement" className="scroll-mt-24 pt-8 border-t border-hairline space-y-3">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  1. User Agreement
                </h2>
                <p>
                  <strong className="text-ink">Our Commitment:</strong> BEMS Group is
                  dedicated to maintaining a secure and accessible platform, providing easy
                  access to resources, smooth interactions, and protection for all users.
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Use our platform responsibly by respecting intellectual property,
                    maintaining a secure account, and refraining from unauthorized actions.
                  </li>
                  <li>
                    Unauthorized activities such as spamming, hacking attempts, or misuse
                    of intellectual property are strictly prohibited.
                  </li>
                </ul>
                <p>
                  <strong className="text-ink">Ongoing Improvements:</strong> We may
                  occasionally update these terms to adapt to emerging needs and will notify
                  users via email or on the website when major changes occur.
                </p>
              </section>

              <section id="data-privacy" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  2. Data Collection &amp; Privacy
                </h2>
                <p>
                  We handle personal, transactional, and browsing information responsibly to
                  enhance services and maintain transparent communication. See full details
                  in our{" "}
                  <Link href="/privacy" className="text-brand font-semibold hover:underline">
                    Privacy &amp; Cookie Policy
                  </Link>
                  .
                </p>
              </section>

              <section id="ip" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  3. Intellectual Property Protection
                </h2>
                <p>
                  All content, designs, logos, and technologies displayed on this website
                  are intellectual property owned by BEMS Group unless otherwise specified.
                  Unauthorized reproduction, distribution, or alteration is prohibited.
                </p>
              </section>

              <section id="liability" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  4. Limitation of Liability
                </h2>
                <p>
                  While we strive to maintain a reliable online experience, unforeseen
                  issues may arise. BEMS Group limits its liability for damages arising from
                  use of our site while remaining committed to addressing issues promptly
                  and professionally.
                </p>
              </section>

              <section id="third-party" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  5. Third-Party Links
                </h2>
                <p>
                  Our website may link to third-party sites and subsidiary domains. BEMS
                  Group is not responsible for the content or privacy practices of external
                  sites; we encourage reviewing their terms when visiting.
                </p>
              </section>

              <section id="governing-law" className="scroll-mt-24 pt-8 border-t border-hairline">
                <h2 className="editorial-serif text-3xl text-ink mb-3">
                  6. Governing Law &amp; Dispute Resolution
                </h2>
                <p className="mb-5">
                  In the event of any dispute, BEMS Group follows a fair and structured
                  process emphasizing amicable resolution through mediation or arbitration.
                  These terms are governed by applicable Nigerian law.
                </p>
                <div className="rounded-[16px] bg-surface border border-hairline p-6">
                  <p>
                    Questions or clarifications? Reach out directly via our{" "}
                    <Link href="/contact" className="text-brand font-semibold hover:underline">
                      Contact Us
                    </Link>{" "}
                    page.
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
