import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Scale, FileCheck, ShieldAlert, Cpu } from "lucide-react";
import logoWhite from "@/assets/logo/nirmaan-logo-white.png";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Nirmaan Innovations" },
      {
        name: "description",
        content:
          "Terms of Service for Nirmaan Innovations — Digital engineering, software architecture, and technology services.",
      },
    ],
  }),
  component: TermsOfService,
});

function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#071B2F] text-white selection:bg-[#F7941D] selection:text-white">
      {/* Top Header */}
      <header className="border-b border-white/10 bg-[#061626]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logoWhite}
              alt="Nirmaan Innovations"
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-mono font-medium text-white/80 transition-all hover:border-[#F7941D] hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="size-3.5 text-[#F7941D]" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        {/* Title Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F7941D]/30 bg-[#F7941D]/10 px-3.5 py-1 text-xs font-mono font-semibold text-[#F7941D] mb-6">
          <Scale className="size-3.5" />
          <span>LEGAL & SERVICE AGREEMENT</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Terms of Service
        </h1>
        <p className="text-sm font-mono text-white/50 mb-12">
          Effective Date: January 1, 2026 · Last Updated: November 2026
        </p>

        <div className="space-y-10 text-white/80 text-sm sm:text-base leading-relaxed">
          {/* Section 1 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <FileCheck className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">1. Acceptance of Terms</h2>
            </div>
            <p className="text-white/70">
              By accessing, browsing, or utilizing the website and services provided by Nirmaan
              Innovations (&quot;Company,&quot; &quot;we,&quot; &quot;our&quot;), you agree to
              comply with and be bound by these Terms of Service. If you do not agree to these
              terms, please refrain from using this website or engaging our services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <Cpu className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">2. Professional Services & Scope</h2>
            </div>
            <p className="mb-3 text-white/70">
              Nirmaan Innovations delivers specialized engineering, custom software development,
              automation workflows, WhatsApp API architectures, and digital product consulting:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Engagement Agreements:</strong> Each client
                engagement is governed by an independent Master Services Agreement (MSA) and
                Statement of Work (SOW).
              </li>
              <li>
                <strong className="text-white">Estimates & Timelines:</strong> Initial project
                timelines and deliverables are provided in good faith and refined during
                architectural discovery.
              </li>
              <li>
                <strong className="text-white">Third-Party Platforms:</strong> Integrations with
                third-party APIs (e.g., Meta WhatsApp Cloud API, Shopify, cloud providers) remain
                subject to their respective terms.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <Scale className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">3. Intellectual Property Rights</h2>
            </div>
            <p className="text-white/70 mb-3">
              Unless explicitly specified under a signed client transfer agreement:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                All site content, trademarks, architecture diagrams, branding, and proprietary
                assets remain the exclusive property of Nirmaan Innovations.
              </li>
              <li>
                Custom deliverables engineered specifically for clients are transferred upon final
                milestone completion and contract settlement.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <ShieldAlert className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">
                4. Limitation of Liability & Governing Law
              </h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-3">
              To the maximum extent permitted by applicable law, Nirmaan Innovations shall not be
              liable for indirect, incidental, punitive, or consequential damages resulting from
              website downtime or third-party network outages.
            </p>
            <p className="text-white/70 leading-relaxed">
              These terms are governed by and construed in accordance with the laws of India. Any
              legal action or dispute arising under these terms shall be subject to the exclusive
              jurisdiction of the competent courts in Rajkot, Gujarat, India.
            </p>
          </section>

          {/* Section 5: Contact */}
          <section className="rounded-2xl border border-[#F7941D]/30 bg-gradient-to-r from-[#F7941D]/10 to-transparent p-6 md:p-8">
            <h2 className="text-xl font-bold font-display text-white mb-2">
              5. Inquiries & Legal Notices
            </h2>
            <p className="text-white/70 mb-4">
              For any legal or contractual questions regarding these terms, contact us at:
            </p>
            <div className="font-mono text-xs text-white/80 space-y-1">
              <p>
                Email:{" "}
                <a
                  href="mailto:contact.nirmaaninnovations@gmail.com"
                  className="text-[#F7941D] hover:underline"
                >
                  contact.nirmaaninnovations@gmail.com
                </a>
              </p>
              <p>Location: Rajkot, Gujarat, India</p>
            </div>
          </section>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-white/10 bg-[#061626] py-8 text-center text-xs text-white/40">
        <p>© 2026 Nirmaan Innovations. All rights reserved.</p>
      </footer>
    </div>
  );
}
