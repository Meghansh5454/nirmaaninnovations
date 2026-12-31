import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Shield, Lock, Eye, FileText } from "lucide-react";
import logoWhite from "@/assets/logo/nirmaan-logo-white.png";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Nirmaan Innovations" },
      {
        name: "description",
        content:
          "Privacy Policy for Nirmaan Innovations — Learn how we collect, handle, and safeguard your project and personal data.",
      },
    ],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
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
          <Shield className="size-3.5" />
          <span>DATA PROTECTION & COMPLIANCE</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm font-mono text-white/50 mb-12">
          Effective Date: January 1, 2026 · Last Updated: November 2026
        </p>

        <div className="space-y-10 text-white/80 text-sm sm:text-base leading-relaxed">
          {/* Section 1 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <Eye className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">1. Information We Collect</h2>
            </div>
            <p className="mb-4 text-white/70">
              Nirmaan Innovations (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) collects only
              information necessary to review inquiries, provide engineering and digital product
              services, and improve our website experience.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Contact Information:</strong> Name, work email
                address, phone number, company details, and inquiry briefs submitted through our initiation form.
              </li>
              <li>
                <strong className="text-white">Technical & Usage Data:</strong> Anonymized metrics
                such as browser type, device specifications, operating system, and general
                navigation flows.
              </li>
              <li>
                <strong className="text-white">Cookies:</strong> We do not use third-party
                advertising cookies. Only essential functional session items are utilized.
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <Lock className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">2. How We Use Your Information</h2>
            </div>
            <p className="mb-3 text-white/70">
              Collected information is strictly used for the following operational purposes:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>Assessing project requirements and responding to enterprise inquiries.</li>
              <li>Drafting proposals, architecture blueprints, and service agreements.</li>
              <li>
                Maintaining application performance, security monitoring, and fraud prevention.
              </li>
              <li>
                We never sell, rent, or trade your personal or project data to third-party
                marketers.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <Shield className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">3. Data Security & Storage</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              We apply industry-standard technical measures, including Transport Layer Security (TLS
              1.3), encrypted communication channels, access controls, and strict internal
              authorization protocols to safeguard data against unauthorized access, loss, or
              disclosure.
            </p>
          </section>

          {/* Section 4 */}
          <section className="rounded-2xl border border-white/10 bg-[#0A223B]/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3 text-white">
              <FileText className="size-5 text-[#F7941D]" />
              <h2 className="text-xl font-bold font-display">4. Your Rights & Compliance</h2>
            </div>
            <p className="mb-3 text-white/70">
              In accordance with India&apos;s Digital Personal Data Protection (DPDP) Act and
              international data standards (such as GDPR), you maintain the right to:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>Request an export of personal data held about you.</li>
              <li>
                Request correction or deletion of your information from our communication logs.
              </li>
              <li>Withdraw consent for future technical communications at any time.</li>
            </ul>
          </section>

          {/* Section 5: Contact */}
          <section className="rounded-2xl border border-[#F7941D]/30 bg-gradient-to-r from-[#F7941D]/10 to-transparent p-6 md:p-8">
            <h2 className="text-xl font-bold font-display text-white mb-2">5. Privacy Inquiries</h2>
            <p className="text-white/70 mb-4">
              If you have any questions or data requests regarding this Privacy Policy, please
              contact our data governance team:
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
