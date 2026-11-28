import { useRef } from "react";
import { useGsap, maskReveal, useMagnetic, EASE } from "@/lib/motion";
import { Eyebrow } from "./Split";
import { SplitReveal, Marquee } from "@/components/motion/MotionKit";
import { scrollToId } from "./Shell";
import raktmapImg from "@/assets/product/raktmap-overview.jpg";
import gatewayImg from "@/assets/product/nirmaan-gateway-overview.jpg";
import {
  HeartPulse,
  MessageSquare,
  ArrowUpRight,
  CheckCircle2,
  Activity,
  ShieldCheck,
  Radio,
  Zap,
} from "lucide-react";

const PRODUCT_MARQUEE_KEYWORDS = [
  "ZERO-LATENCY EMERGENCY DISPATCH",
  "ENTERPRISE WHATSAPP BUSINESS API",
  "HOSPITAL & BLOOD BANK NETWORK",
  "HIGH-CONCURRENCY MESSAGE CLUSTERS",
  "SUB-MINUTE DONOR MATCHING",
  "DEVELOPER REST WEBHOOK ENGINE",
  "REAL-TIME LOGISTICS TELEMETRY",
  "MISSION-CRITICAL INFRASTRUCTURE",
];

export function Pricing() {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref);

  useGsap(ref, (g, reduced) => {
    if (reduced) return;

    maskReveal(g, ".prod-head .mw", ".prod-head");

    // Parallax shift on layered mockup screenshots
    const mm = g.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      g.to(".mockup-layer-raktmap", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "#raktmap",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      g.to(".mockup-layer-gateway", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "#nirmaan-gateway",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Floating technical badges subtle parallax
      g.to(".floating-badge-top", {
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      g.to(".floating-badge-bot", {
        y: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    });
  });

  return (
    <section
      id="products"
      ref={ref}
      data-theme="cream"
      className="relative bg-[#F8F5EF] py-24 md:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Header */}
        <div className="border-b border-border/70 pb-10">
          <div>
            <Eyebrow>Proprietary Products · Built by Nirmaan</Eyebrow>
            <h2 className="prod-head text-[clamp(2.4rem,6vw,5.5rem)] font-extrabold leading-[0.96] text-[#071B2F] tracking-tight">
              <SplitReveal text="Our Products" as="span" />
            </h2>
          </div>
        </div>

        {/* ============================================================== */}
        {/* PRODUCT 01: RAKTMAP                                            */}
        {/* ============================================================== */}
        <article
          id="raktmap"
          className="mt-16 rounded-3xl border border-[#071B2F]/15 bg-white p-6 sm:p-10 lg:p-14 shadow-xl scroll-mt-28 md:scroll-mt-36"
        >
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            {/* Left Column: Product Story & Specifications */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B2F] tracking-tight">
                  RaktMap
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm font-semibold text-[#F7941D]">
                  Real-Time Blood Donor Coordination Platform
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                RaktMap is an intelligent emergency coordination network connecting hospitals with
                compatible blood donors through real-time matching, automated notifications and
                location-aware coordination. Designed to reduce manual outreach and accelerate
                emergency blood response when every second counts.
              </p>

              {/* Key Capabilities */}
              <div className="space-y-2.5 border-t border-border/70 pt-4">
                <h4 className="font-display text-sm font-bold text-[#071B2F]">Key Capabilities</h4>
                {[
                  "Centralized hospital emergency coordination dashboard",
                  "Real-time emergency blood request management",
                  "Blood-group compatibility and nearby donor matching",
                  "Automated WhatsApp donor notifications",
                  "Live donor location, ETA and blood stock visibility",
                ].map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 text-xs text-[#071B2F] font-medium"
                  >
                    <CheckCircle2 className="size-4 text-[#F7941D] shrink-0 mt-0.5" />
                    <span className="leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Pilot Testing Status */}
              <div className="space-y-1.5 pt-1">
                <span className="inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-600 uppercase tracking-wide">
                  PILOT TESTING
                </span>
                <p className="text-xs text-muted-foreground">
                  Currently undergoing pilot use at Charotar Hospital.
                </p>
              </div>

              {/* CTA Link */}
              <div className="pt-2">
                <button
                  onClick={() => scrollToId("contact")}
                  data-cursor="EXPLORE"
                  data-magnetic
                  className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-[#071B2F] px-6 py-3 font-semibold text-white shadow-md hover:bg-[#F7941D] transition-colors text-xs sm:text-sm"
                >
                  <span>Explore RaktMap Platform</span>
                  <ArrowUpRight className="size-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Layered UI Mockup with Floating Technical Labels */}
            <div className="lg:col-span-7 relative">
              {/* Outer Viewport Device Frame */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#071B2F] bg-[#071B2F] shadow-2xl p-2 sm:p-4">
                {/* Browser Top Chrome */}
                <div className="flex items-center border-b border-white/10 pb-2 mb-2 px-2">
                  <div className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-rose-500/80" />
                    <span className="size-2 rounded-full bg-amber-500/80" />
                    <span className="size-2 rounded-full bg-emerald-500/80" />
                  </div>
                </div>

                {/* Poster / Mockup Layer */}
                <div className="relative size-full overflow-hidden rounded-xl bg-white flex items-center justify-center p-1 sm:p-2">
                  <img
                    src={raktmapImg}
                    alt="RaktMap - Real-Time Blood Coordination Platform"
                    className="mockup-layer-raktmap max-h-full max-w-full object-contain rounded-lg will-change-transform"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset["tried"]) {
                        target.dataset["tried"] = "true";
                        target.src = "/assets/product/raktmap-overview.jpg";
                      } else if (target.dataset["tried"] === "true") {
                        target.dataset["tried"] = "fallback";
                        target.src = "/product/raktmap-overview.jpg";
                      }
                    }}
                  />
                </div>
              </div>

              {/* Floating Technical Label 1 (Top-Right) */}
              <div className="floating-badge-top absolute -top-4 -right-2 sm:-right-4 hidden sm:flex items-center gap-2 rounded-xl border border-[#071B2F]/15 bg-white p-3 shadow-xl backdrop-blur-md">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <p className="font-mono text-[10px] font-bold text-[#071B2F]">
                    Sub-Minute Dispatch
                  </p>
                  <p className="text-[9px] text-muted-foreground">Emergency Matching Protocol</p>
                </div>
              </div>

              {/* Floating Technical Label 2 (Bottom-Left) */}
              <div className="floating-badge-bot absolute -bottom-4 -left-2 sm:-left-4 hidden sm:flex items-center gap-2 rounded-xl border border-[#071B2F]/15 bg-white p-3 shadow-xl backdrop-blur-md">
                <Radio className="size-3.5 text-[#F7941D] animate-spin" />
                <div>
                  <p className="font-mono text-[10px] font-bold text-[#071B2F]">
                    Live Geolocation Matching
                  </p>
                  <p className="text-[9px] text-muted-foreground">Radius-based Donor Sync</p>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* ============================================================== */}
        {/* SUBTLE INFINITE PRODUCT KEYWORDS MARQUEE                       */}
        {/* ============================================================== */}
        <div className="my-16">
          <Marquee
            items={PRODUCT_MARQUEE_KEYWORDS}
            speed={25}
            pauseOnHover
            className="bg-white/80 rounded-2xl border border-border/80 shadow-sm"
          />
        </div>

        {/* ============================================================== */}
        {/* PRODUCT 02: NIRMAAN GATEWAY                                    */}
        {/* ============================================================== */}
        <article
          id="nirmaan-gateway"
          className="rounded-3xl border border-[#071B2F]/15 bg-white p-6 sm:p-10 lg:p-14 shadow-xl scroll-mt-28 md:scroll-mt-36"
        >
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            {/* Left Column: Layered UI Mockup with Floating Technical Labels */}
            <div className="order-2 lg:order-1 lg:col-span-7 relative">
              {/* Outer Viewport Device Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#071B2F] bg-[#071B2F] shadow-2xl p-2 sm:p-4">
                {/* Browser Top Chrome */}
                <div className="flex items-center border-b border-white/10 pb-2 mb-2 px-2">
                  <div className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-rose-500/80" />
                    <span className="size-2 rounded-full bg-amber-500/80" />
                    <span className="size-2 rounded-full bg-emerald-500/80" />
                  </div>
                </div>

                {/* Screenshot Layer with Subtle Scroll Parallax */}
                <div className="relative size-full overflow-hidden rounded-xl bg-[#F0F7FC] flex items-center justify-center p-1 sm:p-2">
                  <img
                    src={gatewayImg}
                    alt="Nirmaan Gateway WhatsApp Platform"
                    className="mockup-layer-gateway max-h-full max-w-full object-contain rounded-lg will-change-transform"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset["tried"]) {
                        target.dataset["tried"] = "true";
                        target.src = "/assets/product/nirmaan-gateway-overview.jpg";
                      } else if (target.dataset["tried"] === "true") {
                        target.dataset["tried"] = "fallback";
                        target.src = "/product/nirmaan-gateway-overview.jpg";
                      }
                    }}
                  />
                </div>
              </div>

              {/* Floating Technical Label 1 (Top-Left) */}
              <div className="floating-badge-top absolute -top-4 -left-2 sm:-left-4 hidden sm:flex items-center gap-2 rounded-xl border border-[#071B2F]/15 bg-white p-3 shadow-xl backdrop-blur-md">
                <Zap className="size-3.5 text-[#25D366]" />
                <div>
                  <p className="font-mono text-[10px] font-bold text-[#071B2F]">
                    WhatsApp Business API
                  </p>
                  <p className="text-[9px] text-muted-foreground">Multi-Device Session Cluster</p>
                </div>
              </div>

              {/* Floating Technical Label 2 (Bottom-Right) */}
              <div className="floating-badge-bot absolute -bottom-4 -right-2 sm:-right-4 hidden sm:flex items-center gap-2 rounded-xl border border-[#071B2F]/15 bg-white p-3 shadow-xl backdrop-blur-md">
                <span className="size-2 rounded-full bg-[#F7941D] animate-ping" />
                <div>
                  <p className="font-mono text-[10px] font-bold text-[#071B2F]">
                    100k+/hr Broadcast Engine
                  </p>
                  <p className="text-[9px] text-muted-foreground">Webhook & CRM Sync Active</p>
                </div>
              </div>
            </div>

            {/* Right Column: Product Story & Specifications */}
            <div className="order-1 lg:order-2 lg:col-span-5 space-y-6">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B2F] tracking-tight">
                  Nirmaan Gateway
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm font-semibold text-[#F7941D]">
                  Unified Business Messaging & Automation Platform
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Nirmaan Gateway is an intelligent business communication platform that brings
                WhatsApp automation, multi-agent customer support, scheduled messaging and API
                integrations together in one centralized workspace. Designed to simplify
                communication, streamline workflows and help businesses manage customer interactions
                efficiently.
              </p>

              {/* Key Capabilities */}
              <div className="space-y-2.5 border-t border-border/70 pt-4">
                <h4 className="font-display text-sm font-bold text-[#071B2F]">Key Capabilities</h4>
                {[
                  "Centralized WhatsApp device and session management",
                  "Automated messaging campaigns with safety controls",
                  "Multi-agent shared customer support inbox",
                  "Scheduled messaging and webhook integrations",
                  "Developer APIs and third-party platform connectivity",
                ].map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 text-xs text-[#071B2F] font-medium"
                  >
                    <CheckCircle2 className="size-4 text-[#F7941D] shrink-0 mt-0.5" />
                    <span className="leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              {/* CTA Link */}
              <div className="pt-2">
                <button
                  onClick={() => scrollToId("contact")}
                  data-cursor="EXPLORE"
                  data-magnetic
                  className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-[#071B2F] px-6 py-3 font-semibold text-white shadow-md hover:bg-[#F7941D] transition-colors text-xs sm:text-sm"
                >
                  <span>Inquire About Gateway Integration</span>
                  <ArrowUpRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
