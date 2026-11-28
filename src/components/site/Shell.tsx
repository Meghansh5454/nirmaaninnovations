import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  motion,
  prefersReduced,
  EASE,
  DURATION,
  useSmoothScroll,
  useThemeTransition,
  useScrollProgress,
} from "@/lib/motion";
import logo from "@/assets/logo/nirmaan-logo.png";
import logoWhite from "@/assets/logo/nirmaan-logo-white.png";
import { ScrollProgressBar } from "@/components/motion/MotionKit";

export { useSmoothScroll, useThemeTransition, useScrollProgress };

export const NAV = [
  { id: "top", label: "Home", num: "01" },
  { id: "services", label: "Services", num: "02" },
  { id: "products", label: "Product", num: "03" },
  { id: "about", label: "About", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
];

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const l = (
    window as unknown as {
      __lenis?: { scrollTo: (target: HTMLElement | string, options?: unknown) => void };
    }
  ).__lenis;
  if (l) {
    l.scrollTo(el, { offset: -70 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuOverlayRef = useRef<HTMLDivElement>(null);

  // Header scroll detection & active target highlighting
  useEffect(() => {
    const { ScrollTrigger } = motion();
    const st = ScrollTrigger.create({
      start: 40,
      onToggle: (s) => setScrolled(s.isActive),
    });

    const scrollTargets = [
      { navId: "top", elId: "top" },
      { navId: "services", elId: "services" },
      { navId: "products", elId: "products" },
      { navId: "about", elId: "about" },
      { navId: "contact", elId: "contact" },
    ];

    const sts = scrollTargets
      .map((item) => {
        const el = document.getElementById(item.elId);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (s) => s.isActive && setActive(item.navId),
        });
      })
      .filter(Boolean);

    return () => {
      st.kill();
      sts.forEach((s) => s?.kill());
    };
  }, []);

  // Animated Menu Overlay GSAP Clip-path Wipe
  useEffect(() => {
    if (!menuOverlayRef.current) return;
    const { gsap } = motion();

    if (open) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline({ defaults: { ease: EASE.cinematic } });
      tl.set(menuOverlayRef.current, { display: "flex" })
        .fromTo(
          menuOverlayRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65 },
        )
        .fromTo(
          menuOverlayRef.current.querySelectorAll(".menu-item-row"),
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.05 },
          "-=0.3",
        );
    } else {
      document.body.style.overflow = "";
      const tl = gsap.timeline({ defaults: { ease: EASE.cinematic } });
      tl.to(menuOverlayRef.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.5,
        onComplete: () => {
          if (menuOverlayRef.current) {
            gsap.set(menuOverlayRef.current, { display: "none" });
          }
        },
      });
    }
  }, [open]);

  return (
    <header
      data-nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium ${
        scrolled
          ? "border-b border-border/70 bg-background/85 shadow-[0_8px_30px_-12px_color-mix(in_oklab,var(--ink)_25%,transparent)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8"
        aria-label="Main"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("top");
          }}
          className="flex items-center group py-1"
          data-logo
        >
          <img
            src={logo}
            alt="Nirmaan Innovations"
            className="h-9 sm:h-10 md:h-12 lg:h-[3.25rem] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV.map((n) => {
            const isAct = active === n.id || (!active && n.id === "top");

            return (
              <li key={n.id} data-navlink>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(n.id);
                  }}
                  className={`link-u relative py-1 text-sm font-bold tracking-wide transition-colors ${
                    isAct ? "text-[#08284B]" : "text-[#08284B]/80 hover:text-[#08284B]"
                  }`}
                  data-active={isAct}
                >
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="grid size-10 place-items-center rounded-full border border-border bg-background/80 text-foreground shadow-sm hover:border-primary lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* ============================================================== */}
      {/* ANIMATED FULLSCREEN MENU OVERLAY (CLIP-PATH WIPE FROM TOP)     */}
      {/* ============================================================== */}
      <div
        ref={menuOverlayRef}
        style={{ display: "none", clipPath: "inset(0% 0% 100% 0%)" }}
        className="fixed inset-0 z-40 bg-[#071B2F] text-white flex-col justify-between p-6 sm:p-10 md:p-16 lg:hidden overflow-y-auto min-h-[100dvh]"
      >
        {/* Top Bar inside Overlay */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <img
            src={logoWhite}
            alt="Nirmaan Innovations"
            className="h-9 sm:h-10 w-auto object-contain drop-shadow-sm"
          />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Menu Navigation Links */}
        <div className="my-auto py-8">
          <ul className="space-y-4">
            {NAV.map((item) => (
              <li key={item.id} className="overflow-hidden">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    scrollToId(item.id);
                  }}
                  className="menu-item-row group flex items-baseline gap-4 py-1.5 transition-transform"
                >
                  <span className="font-mono text-sm font-bold text-[#F7941D]">{item.num}</span>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-white/90 group-hover:text-[#F7941D] group-hover:translate-x-2 transition-all">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Overlay Footer Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 font-mono">
          <span>NIRMAAN INNOVATIONS · STUDIO</span>
          <span>BUILDING WHAT'S NEXT · 2026</span>
        </div>
      </div>
    </header>
  );
}

/**
 * CustomCursor
 * Small orange dot (8px) + 40px outer ring that grows and displays labels ("View", "Drag", etc.)
 * Strictly hidden on touch devices and respecting prefers-reduced-motion
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    setEnabled(true);
    const { gsap } = motion();

    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.12, ease: "power2.out" });

    const ringX = gsap.quickTo(ringRef.current, "x", { duration: 0.32, ease: "power3.out" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: 0.32, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    window.addEventListener("mousemove", onMove);

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-cursor]");
      if (!target) return;
      const val = target.getAttribute("data-cursor");
      setLabel(val === "" || val === "true" ? "" : (val ?? ""));
      setIsHovering(true);
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-cursor]");
      if (target) {
        setIsHovering(false);
        setLabel("");
      }
    };

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Inner Small Orange Dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F7941D] will-change-transform shadow-[0_0_8px_rgba(247,148,29,0.8)]"
      />

      {/* Outer 40px Ring (Expands smoothly over data-cursor elements) */}
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[99] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F7941D] flex items-center justify-center transition-all duration-300 ease-out will-change-transform ${
          isHovering
            ? label
              ? "px-3.5 py-1.5 w-auto h-auto min-w-16 min-h-16 rounded-full bg-[#071B2F]/90 text-white border-[#F7941D] backdrop-blur-sm"
              : "size-14 bg-[#F7941D]/20 scale-125"
            : "size-10 bg-transparent"
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-bold tracking-widest text-[#F7941D] uppercase">
            {label}
          </span>
        )}
      </div>
    </>
  );
}

/**
 * Subtle Page Transition Wipe between routes
 */
export function PageTransitionWipe() {
  const wipeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced() || !wipeRef.current) return;
    const { gsap } = motion();

    gsap.fromTo(
      wipeRef.current,
      { yPercent: 0 },
      { yPercent: -100, duration: 0.75, ease: EASE.cinematic },
    );
  }, []);

  return (
    <div
      ref={wipeRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[110] bg-[#071B2F] will-change-transform"
    />
  );
}

export function ScrollProgress() {
  return <ScrollProgressBar />;
}
