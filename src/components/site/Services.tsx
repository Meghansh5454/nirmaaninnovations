import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGsap, maskReveal } from "@/lib/motion";
import { Split, Arrow, Eyebrow } from "./Split";
import webPreview from "@/assets/services/services-web.jpg";
import appPreview from "@/assets/services/services-app.png";
import marketingPreview from "@/assets/services/services-marketing.jpg";
import whatsappPreview from "@/assets/services/services-whatsapp.jpg";
import customPreview from "@/assets/services/services-custom.jpg";

interface ServiceItem {
  t: string;
  d: string;
  v: string;
  num: string;
  tags: string[];
}

const SERVICES: ServiceItem[] = [
  {
    t: "Website Development",
    d: "We build engaging websites and powerful e-commerce experiences that bring brands to life and turn visitors into customers.",
    v: "web",
    num: "01",
    tags: ["Web Dev", "Redesign", "Shopify"],
  },
  {
    t: "App Development",
    d: "We engineer intuitive, high-performance mobile applications for iOS and Android that engage users and deliver seamless digital experiences.",
    v: "app",
    num: "02",
    tags: ["iOS & Android", "React Native", "Mobile UI"],
  },
  {
    t: "Digital Marketing",
    d: "We turn creative strategies and data-driven campaigns into stronger brands, wider reach and meaningful growth.",
    v: "marketing",
    num: "03",
    tags: ["Strategy", "Growth", "Results"],
  },
  {
    t: "WhatsApp Automation & API Integration",
    d: "We connect platforms, automate conversations and streamline workflows to make every interaction effortless.",
    v: "whatsapp",
    num: "04",
    tags: ["Automation", "API Connect", "Workflows"],
  },
  {
    t: "Custom Digital Systems",
    d: "We transform unique ideas and complex challenges into purpose-built digital solutions that make a real difference.",
    v: "custom",
    num: "05",
    tags: ["Strategy", "Architecture", "Delivery"],
  },
];

function getHeroPreview(v: string): string {
  if (v === "web") return webPreview || "/assets/services/services-web.jpg";
  if (v === "app") return appPreview || "/assets/services/services-app.png";
  if (v === "whatsapp") return whatsappPreview || "/assets/services/services-whatsapp.jpg";
  if (v === "custom") return customPreview || "/assets/services/services-custom.jpg";
  return marketingPreview || "/assets/services/services-marketing.jpg";
}

export function Services() {
  const ref = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const isManualClick = useRef(false);
  const manualTimerRef = useRef<NodeJS.Timeout | null>(null);

  const fallbackService: ServiceItem = {
    t: "Website Development",
    d: "We build engaging websites and powerful e-commerce experiences that bring brands to life and turn visitors into customers.",
    v: "web",
    num: "01",
    tags: ["Website Dev", "Website Redesign", "Shopify Design"],
  };

  const currentService: ServiceItem = SERVICES[active] ?? SERVICES[0] ?? fallbackService;

  const handleServiceSelect = (targetIdx: number) => {
    const bounded = Math.max(0, Math.min(SERVICES.length - 1, targetIdx));
    activeRef.current = bounded;
    setActive(bounded);
    isManualClick.current = true;
    if (manualTimerRef.current) clearTimeout(manualTimerRef.current);
    manualTimerRef.current = setTimeout(() => {
      isManualClick.current = false;
    }, 1200);
  };

  const goToService = (targetIdx: number) => {
    handleServiceSelect(targetIdx);
  };

  const handlePrev = () => {
    goToService(active > 0 ? active - 1 : SERVICES.length - 1);
  };

  const handleNext = () => {
    goToService(active < SERVICES.length - 1 ? active + 1 : 0);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !e.changedTouches[0]) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (diffX > 40) {
      handleNext();
    } else if (diffX < -40) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  useGsap(ref, (g, reduced) => {
    if (reduced) return;
    maskReveal(g, ".svc-head .mw", ".svc-head");

    const mm = g.matchMedia();

    // Desktop: Pinned section with scroll scrub and manual override (>=1024px)
    mm.add("(min-width: 1024px)", () => {
      g.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "+=120%",
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          onUpdate: (self) => {
            if (!isManualClick.current) {
              const idx = Math.min(
                SERVICES.length - 1,
                Math.floor(self.progress * SERVICES.length),
              );
              if (activeRef.current !== idx) {
                activeRef.current = idx;
                setActive(idx);
              }
            }
          },
        },
      });
    });
  });

  return (
    <section
      id="services"
      ref={ref}
      data-theme="light"
      className="relative bg-white py-0 lg:py-0 overflow-visible lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
    >
      {/* ========================================================= */}
      {/* MOBILE VIEW (< 1024px): Clean Interactive Showcase        */}
      {/* ========================================================= */}
      <div className="lg:hidden relative w-full pt-6 pb-12 px-3 sm:px-6">
        <div
          className="w-[88%] max-w-[340px] sm:max-w-[370px] mx-auto flex flex-col gap-3 select-none"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Mobile Header: Clean, Compact, Aligned with Cards */}
          <div className="pb-1.5 border-b border-border/60 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="h-0.5 w-3.5 bg-[#EE851A] rounded-full" />
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#EE851A] font-bold">
                  Capabilities & Services
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B2F] tracking-tight">
                What We Build
              </h2>
            </div>
            {/* Step badge */}
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF4EE] border border-[#F7941D]/25 shadow-2xs">
              <span className="size-1.5 rounded-full bg-[#EE851A] animate-pulse" />
              <span className="font-mono text-[10.5px] font-bold text-[#EE851A]">
                {SERVICES[active]?.num ?? "01"} / {String(SERVICES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Top Half: Visual Showcase Card with Complete Image Framing */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#071B2F] shadow-xl shrink-0">
            {/* Service Visual Layers with Ambient Frame and Full Contained Artwork */}
            {SERVICES.map((s, i) => {
              const isSelected = active === i;
              const heroSrc = getHeroPreview(s.v);
              return (
                <div
                  key={s.v}
                  aria-hidden={!isSelected}
                  className="absolute inset-0 transition-all duration-500 ease-out will-change-[opacity,transform] overflow-hidden"
                  style={{
                    opacity: isSelected ? 1 : 0,
                    transform: isSelected ? "scale(1)" : "scale(1.02)",
                    pointerEvents: isSelected ? "auto" : "none",
                  }}
                >
                  {/* Ambient matching atmosphere behind the artwork */}
                  <img
                    src={heroSrc}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 size-full object-cover blur-2xl opacity-35 scale-110 pointer-events-none select-none"
                  />

                  {/* Gradient vignette for top badge and bottom pill readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B2F]/85 via-transparent to-[#071B2F]/60 pointer-events-none z-1" />

                  {/* Full, Uncropped Foreground Artwork */}
                  <div className="relative size-full flex items-center justify-center pt-8 pb-12 px-3.5 z-2">
                    <img
                      src={heroSrc}
                      alt={`${s.t} capability showcase`}
                      loading="eager"
                      decoding="async"
                      className="max-h-full max-w-full w-auto h-auto object-contain object-center rounded-xl drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)] transition-transform duration-500"
                    />
                  </div>
                </div>
              );
            })}

            {/* Top-Left Tag: Clean dash + uppercase orange label */}
            <div className="absolute top-3 left-3.5 z-10 pointer-events-none">
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-4 bg-[#EE851A] rounded-full shadow-xs" />
                <span className="font-mono text-[9.5px] uppercase tracking-widest text-[#EE851A] font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                  SERVICE CAPABILITY
                </span>
              </div>
            </div>

            {/* Bottom Floating Pill: Glass container with tags and counter */}
            <div className="absolute inset-x-2.5 bottom-2.5 z-10 pointer-events-none">
              <div className="rounded-full border border-white/15 bg-[#091F35]/90 px-3 py-1.5 backdrop-blur-md flex items-center justify-between shadow-xl">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-white/95 overflow-hidden">
                  {currentService.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 shrink-0">
                      <span className="size-1 rounded-full bg-[#EE851A] shrink-0" />
                      <span className="font-medium whitespace-nowrap">{tag}</span>
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[9.5px] font-bold text-[#EE851A] ml-1.5 shrink-0">
                  {`${currentService.num} / ${String(SERVICES.length).padStart(2, "0")}`}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Half: Dedicated Details Card with Smooth Stacked Cross-Fade */}
          <div className="w-full rounded-2xl border border-border/80 bg-[#FAF4EE]/95 backdrop-blur-sm p-3.5 shadow-sm flex flex-col justify-between shrink-0 overflow-hidden">
            {/* Stacked Details Layers for Silky Smooth Cross-Fading */}
            <div className="relative min-h-[72px]">
              {SERVICES.map((s, i) => {
                const isSelected = active === i;
                return (
                  <div
                    key={s.v}
                    aria-hidden={!isSelected}
                    className="absolute inset-0 transition-all duration-500 ease-out flex flex-col justify-between"
                    style={{
                      opacity: isSelected ? 1 : 0,
                      transform: isSelected ? "translateY(0)" : "translateY(6px)",
                      pointerEvents: isSelected ? "auto" : "none",
                    }}
                  >
                    <div>
                      {/* Service Title */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono text-xs font-bold text-[#F7941D] shrink-0">
                            {s.num}
                          </span>
                          <h3 className="font-display text-base font-bold text-[#071B2F] leading-tight truncate">
                            {s.t}
                          </h3>
                        </div>
                        <div className="size-6.5 rounded-full bg-[#F7941D]/10 text-[#F7941D] flex items-center justify-center shrink-0">
                          <Arrow className="size-3 -rotate-45" />
                        </div>
                      </div>

                      {/* Full Description */}
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {s.d}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Navigation: Step Dots + Arrow Buttons */}
            <div className="pt-2 mt-1 border-t border-border/60 flex items-center justify-between relative z-10">
              {/* Pagination Dots */}
              <div className="flex items-center gap-1.5">
                {SERVICES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goToService(i)}
                    aria-label={`Jump to capability 0${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === i
                        ? "w-5 bg-[#EE851A]"
                        : "w-1.5 bg-[#071B2F]/20 hover:bg-[#071B2F]/40"
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next Circular Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous capability"
                  className="size-7.5 rounded-full border border-border/80 bg-white flex items-center justify-center text-[#071B2F] hover:bg-[#FAF4EE] active:scale-95 transition-all shadow-2xs"
                >
                  <ChevronLeft className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next capability"
                  className="size-7.5 rounded-full bg-[#F7941D] text-white flex items-center justify-center hover:bg-[#EE851A] shadow-sm active:scale-95 transition-all"
                >
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* DESKTOP VIEW (>= 1024px): Transparent Component & Sticky Image Showcase */}
      {/* ========================================================= */}
      <div className="hidden lg:flex flex-col justify-center mx-auto max-w-7xl px-8 w-full py-8 xl:py-10">
        {/* Section Header */}
        <div className="border-b border-border/70 pb-5 mb-7 xl:mb-9 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-0.5 w-5 bg-[#EE851A] rounded-full" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#EE851A] font-bold">
                Capabilities & Services
              </span>
            </div>
            <h2 className="svc-head text-3xl xl:text-4xl 2xl:text-5xl font-extrabold text-[#071B2F] tracking-tight">
              <Split text="What We Build" />
            </h2>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF4EE] border border-[#F7941D]/25 shadow-2xs">
            <span className="size-2 rounded-full bg-[#EE851A] animate-pulse" />
            <span className="font-mono text-xs font-bold text-[#EE851A]">
              {SERVICES[active]?.num ?? "01"} / {String(SERVICES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* 2-Column Grid: Left Transparent Services List & Right Services Image Component */}
        <div className="grid gap-8 lg:gap-10 xl:gap-12 lg:grid-cols-[1.15fr_1fr] items-center">
          {/* Column 1: Services Name in Transparent Glass Component */}
          <div className="w-full rounded-[28px] border border-slate-200/80 bg-white/70 backdrop-blur-xl p-4 xl:p-6 shadow-xl shadow-[#071B2F]/5 divide-y divide-border/60">
            {SERVICES.map((s, i) => {
              const isActive = active === i;

              return (
                <div
                  key={s.t}
                  role="button"
                  tabIndex={0}
                  data-cursor="VIEW"
                  onClick={() => handleServiceSelect(i)}
                  onMouseEnter={() => {
                    if (!isManualClick.current) {
                      activeRef.current = i;
                      setActive(i);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleServiceSelect(i);
                    }
                  }}
                  className={`group flex items-start gap-4 xl:gap-5 py-3 xl:py-4 px-3.5 rounded-2xl transition-all duration-300 cursor-pointer focus:outline-none ${
                    isActive ? "bg-[#FAF4EE]/70 shadow-xs" : "hover:bg-slate-50/60"
                  }`}
                >
                  {/* Service Number */}
                  <span
                    className={`mt-1 font-mono text-xs xl:text-sm font-bold transition-colors duration-300 ${
                      isActive ? "text-[#EE851A]" : "text-slate-400 group-hover:text-slate-600"
                    }`}
                  >
                    {s.num}
                  </span>

                  {/* Service Title & Expandable Description */}
                  <div className="flex-1 min-w-0">
                    <span
                      className={`block font-display text-lg xl:text-xl 2xl:text-2xl font-bold leading-tight transition-all duration-300 ${
                        isActive
                          ? "text-[#071B2F] translate-x-1"
                          : "text-[#071B2F]/70 group-hover:text-[#071B2F]"
                      }`}
                    >
                      {s.t}
                    </span>

                    {/* Expandable Description */}
                    <div
                      className={`grid transition-all duration-300 ease-out overflow-hidden ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100 mt-2"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs xl:text-sm text-slate-600 leading-relaxed max-w-xl">
                          {s.d}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Arrow Action Indicator */}
                  <span
                    className={`mt-1 grid size-8 xl:size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? "-rotate-45 border-[#EE851A] bg-[#EE851A] text-white shadow-sm scale-105"
                        : "border-slate-200 text-slate-400 group-hover:border-[#071B2F] group-hover:text-[#071B2F]"
                    }`}
                  >
                    <Arrow className="size-3.5 xl:size-4" />
                  </span>
                </div>
              );
            })}
          </div>

          {/* Column 2: Services Image Component (Edge-to-Edge Image with Service Capability & 01/05 Overlays) */}
          <div className="w-full flex justify-center lg:justify-end items-center">
            <div className="aspect-[4/5] w-full max-w-[460px] xl:max-w-[500px] max-h-[520px] overflow-hidden rounded-[28px] border border-slate-200/80 bg-slate-100 shadow-2xl shadow-[#071B2F]/10 relative">
              {/* Service Visual Layers with Full Edge-to-Edge Image */}
              {SERVICES.map((s, i) => {
                const isSelected = active === i;
                const heroSrc = getHeroPreview(s.v);
                return (
                  <div
                    key={s.v}
                    aria-hidden={!isSelected}
                    className="absolute inset-0 transition-all duration-500 ease-out will-change-[opacity,transform] overflow-hidden"
                    style={{
                      opacity: isSelected ? 1 : 0,
                      transform: isSelected ? "scale(1)" : "scale(1.02)",
                      pointerEvents: isSelected ? "auto" : "none",
                    }}
                  >
                    <img
                      src={heroSrc}
                      alt={`${s.t} capability showcase`}
                      loading="eager"
                      decoding="async"
                      className="size-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                    />
                  </div>
                );
              })}

              {/* Subtle top/bottom contrast gradient for label and pill readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B2F]/70 via-transparent to-[#071B2F]/40 pointer-events-none z-1" />

              {/* Top Tag: Clean dash + uppercase orange label */}
              <div className="absolute top-4 left-5 z-10 pointer-events-none">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#EE851A] rounded-full shadow-xs" />
                  <span className="font-mono text-xs uppercase tracking-widest text-[#EE851A] font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                    SERVICE CAPABILITY
                  </span>
                </div>
              </div>

              {/* Bottom Feature Pill: Glass container with tags and 01/05 counter */}
              <div className="absolute inset-x-4 bottom-4 z-10 pointer-events-none">
                <div className="rounded-full border border-white/20 bg-[#091F35]/85 px-4 py-2 backdrop-blur-md flex items-center justify-between shadow-xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] xl:text-xs text-white/95">
                    {currentService.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1.5">
                        <span className="size-1.5 rounded-full bg-[#EE851A]" />
                        <span className="font-medium whitespace-nowrap">{tag}</span>
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-xs font-bold text-[#EE851A] ml-2 shrink-0">
                    {`${currentService.num} / ${String(SERVICES.length).padStart(2, "0")}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Feather Blend into Deep Navy (Desktop only) */}
      <div className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-16 md:h-24 bg-gradient-to-b from-transparent via-[#071B2F]/40 to-[#071B2F] z-10" />
    </section>
  );
}
