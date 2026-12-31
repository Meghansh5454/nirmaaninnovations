import React, { useRef, useEffect, useState, type ReactNode } from "react";
import { motion, prefersReduced, EASE, DURATION, useScrollProgress } from "@/lib/motion";

/**
 * <SplitReveal>
 * Masks and reveals text lines/words upwards from overflow-hidden container (yPercent 110 -> 0)
 */
export function SplitReveal({
  text,
  className = "",
  as: Component = "span",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  delay?: number;
}) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReduced() || !containerRef.current) return;
    const { gsap } = motion();
    const words = containerRef.current.querySelectorAll(".sr-word");

    const tween = gsap.from(words, {
      yPercent: 110,
      opacity: 0,
      duration: DURATION.reveal,
      ease: EASE.cinematic,
      stagger: 0.04,
      delay,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        once: true,
      },
    });

    return () => {
      tween.kill();
    };
  }, [delay]);

  const words = text.split(" ");

  return (
    <Component
      ref={containerRef as unknown as React.Ref<never>}
      className={`inline-block ${className}`}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-top mr-[0.25em]">
          <span className="sr-word inline-block will-change-transform">{w}</span>
        </span>
      ))}
    </Component>
  );
}

/**
 * <ImageReveal>
 * Smooth clip-path wipe from bottom/inset + zoom-out scale (1.25 -> 1)
 */
export function ImageReveal({
  src,
  alt,
  className = "",
  aspect = "aspect-[16/9]",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  loading?: "lazy" | "eager";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (prefersReduced() || !containerRef.current || !imgRef.current) return;
    const { gsap } = motion();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        once: true,
      },
    });

    tl.fromTo(
      containerRef.current,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.section, ease: EASE.cinematic },
    ).fromTo(
      imgRef.current,
      { scale: 1.25 },
      { scale: 1, duration: DURATION.section, ease: EASE.smooth },
      0,
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden will-change-[clip-path] ${aspect} ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        className="size-full object-cover will-change-transform"
      />
    </div>
  );
}

/**
 * <Parallax>
 * Subtle vertical parallax scroll shift tied to ScrollTrigger
 */
export function Parallax({
  children,
  speed = 1,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced() || !targetRef.current || window.innerWidth < 768) return;
    const { gsap } = motion();

    const tween = gsap.to(targetRef.current, {
      yPercent: speed * 15,
      ease: "none",
      scrollTrigger: {
        trigger: targetRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      tween.kill();
    };
  }, [speed]);

  return (
    <div ref={targetRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * <Magnetic>
 * Smooth magnetic cursor attraction for buttons/interactive elements (desktop only)
 */
export function Magnetic({
  children,
  strength = 0.3,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced() || !elRef.current || !window.matchMedia("(hover: hover)").matches) return;
    const { gsap } = motion();
    const el = elRef.current;

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: EASE.primary });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: EASE.primary });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      xTo(0);
      yTo(0);
    };
  }, [strength]);

  return (
    <div ref={elRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * <Marquee>
 * Infinite scrolling text/keyword marquee, pauses on hover, reduced-motion safe
 */
export function Marquee({
  items,
  speed = 28,
  pauseOnHover = true,
  className = "",
}: {
  items: string[];
  speed?: number;
  pauseOnHover?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`group relative flex overflow-hidden select-none border-y border-white/10 py-3 ${className}`}
    >
      <div
        className={`flex min-w-full shrink-0 items-center justify-around gap-8 animate-marquee ${
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 whitespace-nowrap">
            <span className="font-mono text-xs uppercase tracking-widest text-[#F7941D]">
              {item}
            </span>
            <span className="size-1.5 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className={`flex min-w-full shrink-0 items-center justify-around gap-8 animate-marquee ${
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        {items.map((item, idx) => (
          <div key={`dup-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span className="font-mono text-xs uppercase tracking-widest text-[#F7941D]">
              {item}
            </span>
            <span className="size-1.5 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * <ScrollProgressBar>
 * Fixed thin orange scroll progress bar at the very top
 */
export function ScrollProgressBar() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[90] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-[#F7941D] shadow-[0_0_8px_rgba(247,148,29,0.9)] origin-left will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
