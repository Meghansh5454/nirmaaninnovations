import { useRef, useState, useEffect, useCallback } from "react";
import { useGsap, motion, useMagnetic, prefersReduced } from "@/lib/motion";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

import projectJdz from "@/assets/project/project-jdz.jpg";
import projectSonal from "@/assets/project/project-sonal.jpg";
import projectCrownapple from "@/assets/project/project-Crownaple.jpg";

export interface ClientProject {
  id: string;
  num: string;
  title: string;
  client: string;
  category: string;
  description: string;
  image: string;
  fallbackImage: string;
  hasLiveUrl: boolean;
  liveUrl?: string | undefined;
}

const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: "jdz-yashoda",
    num: "01",
    title: "JDZ by Yashoda",
    client: "JDZ by Yashoda",
    category: "FASHION E-COMMERCE",
    description:
      "A modern fashion e-commerce experience designed to showcase collections, elevate the brand identity and make online shopping seamless through an elegant, user-friendly storefront.",
    image: projectJdz || "/assets/project/project-jdz.jpg",
    fallbackImage: "/assets/project/project-jdz.jpg",
    hasLiveUrl: true,
    liveUrl: "https://jdzbyjashoda.com",
  },
  {
    id: "sonal-perfumes",
    num: "02",
    title: "Sonal Perfumes",
    client: "Sonal Perfumes",
    category: "LUXURY E-COMMERCE & DIGITAL BRANDING",
    description:
      "An immersive digital storefront for a premium perfume brand, combining elegant product showcases, refined visual storytelling and a seamless shopping experience to bring every fragrance closer to its audience.",
    image: projectSonal || "/assets/project/project-sonal.jpg",
    fallbackImage: "/assets/project/project-sonal.jpg",
    hasLiveUrl: false,
    liveUrl: undefined,
  },
  {
    id: "Crownaple",
    num: "03",
    title: "Crownaple",
    client: "Crownaple",
    category: "DIGITAL MARKETING & BRAND EXPERIENCE",
    description:
      "A bold digital identity and immersive web experience for a creative digital marketing brand, featuring distinctive pineapple-inspired visuals, engaging animations and a modern approach to showcasing brand growth solutions.",
    image: projectCrownapple || "/assets/project/project-Crownaple.jpg",
    fallbackImage: "/assets/project/project-Crownaple.jpg",
    hasLiveUrl: true,
    liveUrl: "https://crownaple.in",
  },
];

const AUTOPLAY_INTERVAL = 5000;

const fallbackProj: ClientProject = CLIENT_PROJECTS[0]!;

export function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckStageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const detailsRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Deck position state (continuous float)
  const posRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  // Active details project display state for smooth mask-up transitions
  const [displayProj, setDisplayProj] = useState<ClientProject>(fallbackProj);

  // Dragging and interaction flags
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const lastDragTimeRef = useRef(0);
  const lastDragXRef = useRef(0);
  const dragVelocityRef = useRef(0);

  // Wheel debounce
  const lastWheelTimeRef = useRef(0);

  // Hover / Focus / Intersection states for autoplay
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isVisibleRef = useRef(false);
  const autoplayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoplayProgressTweenRef = useRef<gsap.core.Tween | null>(null);

  // Magnetic button hook on section
  useMagnetic(sectionRef, 0.25);

  // Compute wrapped offset d for looping carousel
  const getWrappedOffset = useCallback((i: number, p: number, count: number): number => {
    let diff = (((i - p) % count) + count) % count;
    if (diff > count / 2) diff -= count;
    return diff;
  }, []);

  // Update card transforms based on pos
  const updateDeck = useCallback(
    (p: number) => {
      if (typeof window === "undefined") return;
      const isMobile = window.innerWidth < 768;
      const count = CLIENT_PROJECTS.length;
      const xFactor = isMobile ? 0.5 : 0.64;
      const rotFactor = isMobile ? 5 : 7;
      const maxRot = 18;

      cardRefs.current.forEach((cardEl, i) => {
        if (!cardEl) return;
        const cardWidth = cardEl.offsetWidth || (isMobile ? window.innerWidth * 0.78 : 420);
        const d = getWrappedOffset(i, p, count);
        const absD = Math.abs(d);

        const translateX = d * (cardWidth * xFactor);
        const rawRot = d * rotFactor;
        const rotateZ = Math.max(-maxRot, Math.min(maxRot, rawRot));
        const translateY = Math.pow(absD, 1.4) * 20;
        const scale = 1 - Math.min(absD, 2) * 0.12;
        const opacity = 1 - Math.min(absD, 2) * 0.28;
        const blur = absD < 0.35 ? 0 : Math.min(absD, 2) * 1.2;
        const zIndex = Math.round(100 - absD * 10);

        cardEl.style.transform = `translate3d(${translateX}px, ${translateY}px, 0px) rotateZ(${rotateZ}deg) scale(${scale})`;
        cardEl.style.opacity = `${opacity}`;
        cardEl.style.filter = blur > 0 ? `blur(${blur}px)` : "none";
        cardEl.style.zIndex = `${zIndex}`;

        // Highlight active card top border
        const topBar = cardEl.querySelector(".card-top-bar") as HTMLElement | null;
        if (topBar) {
          topBar.style.opacity = absD < 0.4 ? "1" : "0";
        }

        // Pointer events: only focused card allows interactive internal clicks, neighbours take focus on click
        cardEl.style.cursor = absD < 0.4 ? "grab" : "pointer";
      });
    },
    [getWrappedOffset],
  );

  // Animate deck pos to target
  const animateTo = useCallback(
    (target: number, duration: number = 0.95) => {
      if (typeof window === "undefined") return;
      const { gsap } = motion();
      gsap.killTweensOf(posRef);

      gsap.to(posRef, {
        current: target,
        duration,
        ease: "power3.out",
        onUpdate: () => {
          updateDeck(posRef.current);
        },
        onComplete: () => {
          const count = CLIENT_PROJECTS.length;
          const normalized = ((Math.round(posRef.current) % count) + count) % count;
          setActiveIdx(normalized);
        },
      });

      // Compute upcoming active index immediately for synchronized text swap
      const count = CLIENT_PROJECTS.length;
      const nextIdx = ((Math.round(target) % count) + count) % count;
      setActiveIdx(nextIdx);
    },
    [updateDeck],
  );

  // Restart autoplay progress bar animation
  const resetAutoplayProgress = useCallback(() => {
    if (prefersReduced() || typeof window === "undefined" || !progressBarRef.current) return;
    const { gsap } = motion();
    if (autoplayProgressTweenRef.current) {
      autoplayProgressTweenRef.current.kill();
    }
    gsap.set(progressBarRef.current, { scaleX: 0 });
    autoplayProgressTweenRef.current = gsap.to(progressBarRef.current, {
      scaleX: 1,
      duration: AUTOPLAY_INTERVAL / 1000,
      ease: "linear",
    });
  }, []);

  // Autoplay loop setup
  const startAutoplay = useCallback(() => {
    if (prefersReduced() || typeof window === "undefined") return;
    if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);

    resetAutoplayProgress();

    autoplayTimerRef.current = setInterval(() => {
      if (
        !isHoveredRef.current &&
        !isFocusedRef.current &&
        !isDraggingRef.current &&
        isVisibleRef.current
      ) {
        animateTo(Math.round(posRef.current) + 1);
        resetAutoplayProgress();
      }
    }, AUTOPLAY_INTERVAL);
  }, [animateTo, resetAutoplayProgress]);

  const stopAutoplay = useCallback(() => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
      autoplayTimerRef.current = null;
    }
    if (autoplayProgressTweenRef.current) {
      autoplayProgressTweenRef.current.pause();
    }
  }, []);

  // When activeIdx changes, execute mask-up transition on details below the deck
  useEffect(() => {
    const nextProj = CLIENT_PROJECTS[activeIdx] ?? fallbackProj;
    if (nextProj.id === displayProj.id) return;

    if (prefersReduced() || typeof window === "undefined" || !detailsRef.current) {
      setDisplayProj(nextProj);
      return;
    }

    const { gsap } = motion();
    const detailsEl = detailsRef.current;
    const items = detailsEl.querySelectorAll(".detail-swap-item");

    // Old text leaves: yPercent -100 over 0.35s
    gsap.to(items, {
      yPercent: -100,
      opacity: 0,
      duration: 0.35,
      ease: "power3.in",
      stagger: 0.04,
      onComplete: () => {
        setDisplayProj(nextProj);
        // New text enters: yPercent 100 to 0 over 0.6s, power3.out, stagger 0.06
        gsap.fromTo(
          items,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.06,
          },
        );
      },
    });
  }, [activeIdx, displayProj.id]);

  // Pointer drag events for deck
  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = posRef.current;
    dragDistanceRef.current = 0;
    lastDragXRef.current = e.clientX;
    lastDragTimeRef.current = performance.now();
    dragVelocityRef.current = 0;

    stopAutoplay();

    if (deckStageRef.current) {
      deckStageRef.current.setPointerCapture(e.pointerId);
      deckStageRef.current.style.cursor = "grabbing";
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.abs(deltaX);

    const isMobile = window.innerWidth < 768;
    const cardEl = cardRefs.current[0];
    const cardWidth = cardEl?.offsetWidth || (isMobile ? window.innerWidth * 0.78 : 420);
    const xFactor = isMobile ? 0.5 : 0.64;

    posRef.current = dragStartPosRef.current - deltaX / (cardWidth * xFactor);
    updateDeck(posRef.current);

    // Calculate drag velocity
    const now = performance.now();
    const dt = now - lastDragTimeRef.current;
    if (dt > 10) {
      dragVelocityRef.current = (e.clientX - lastDragXRef.current) / dt;
      lastDragXRef.current = e.clientX;
      lastDragTimeRef.current = now;
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    if (deckStageRef.current) {
      deckStageRef.current.style.cursor = "grab";
      try {
        deckStageRef.current.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    }

    // Add flick velocity momentum and snap to nearest integer
    const velocityOffset = -dragVelocityRef.current * 0.18;
    const target = Math.round(posRef.current + velocityOffset);
    animateTo(target);

    // Resume autoplay after brief delay
    setTimeout(() => {
      if (!isHoveredRef.current && isVisibleRef.current) {
        startAutoplay();
      }
    }, 1200);
  };

  // Card click handler: clicking side card brings it to focus
  const handleCardClick = (cardIndex: number) => {
    // If user dragged more than 6px, ignore click
    if (dragDistanceRef.current > 6) return;

    const d = getWrappedOffset(cardIndex, posRef.current, CLIENT_PROJECTS.length);
    if (Math.abs(d) > 0.4) {
      animateTo(Math.round(posRef.current + d));
    }
  };

  // Touchpad, Wheel & Touch Gesture listener for ultra-smooth finger scrolling
  useEffect(() => {
    const stage = deckStageRef.current;
    if (!stage) return;

    let wheelTimeout: ReturnType<typeof setTimeout> | null = null;
    let accumulatedDeltaY = 0;
    let lastWheelTime = performance.now();
    let wheelVelocity = 0;

    // --- WHEEL & TOUCHPAD HANDLER ---
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - lastWheelTime);
      lastWheelTime = now;

      // Two-finger horizontal swipe on trackpad emits deltaX.
      // Shift + vertical scroll also behaves as horizontal scroll.
      const isShift = e.shiftKey && Math.abs(e.deltaY) > 0.5;
      const hasHorizontalDelta = Math.abs(e.deltaX) > 0.5;
      const isHorizontalDominant = Math.abs(e.deltaX) >= Math.abs(e.deltaY) * 0.7;

      if ((hasHorizontalDelta && isHorizontalDominant) || isShift) {
        // Prevent browser horizontal back/forward history navigation
        e.preventDefault();
        stopAutoplay();

        const { gsap } = motion();
        gsap.killTweensOf(posRef);

        const delta = isShift ? e.deltaY : e.deltaX;
        const isMobile = window.innerWidth < 768;
        const cardEl = cardRefs.current[0];
        const cardWidth = cardEl?.offsetWidth || (isMobile ? window.innerWidth * 0.78 : 420);
        const xFactor = isMobile ? 0.5 : 0.64;

        // Smooth 1:1 real-time tracking with fingers
        posRef.current += delta / (cardWidth * xFactor * 1.25);
        updateDeck(posRef.current);

        wheelVelocity = delta / dt;

        // When fingers lift off the touchpad, snap smoothly to the nearest card with momentum
        if (wheelTimeout) clearTimeout(wheelTimeout);
        wheelTimeout = setTimeout(() => {
          const momentum = Math.max(-0.6, Math.min(0.6, wheelVelocity * 10));
          const target = Math.round(posRef.current + momentum);
          animateTo(target);
          resetAutoplayProgress();

          setTimeout(() => {
            if (!isHoveredRef.current && isVisibleRef.current) {
              startAutoplay();
            }
          }, 1500);
        }, 110);
      } else if (Math.abs(e.deltaY) > 4) {
        // Continuous looping vertical scroll over the cards (loops infinitely again and again)
        accumulatedDeltaY += e.deltaY;

        if (Math.abs(accumulatedDeltaY) > 55) {
          e.preventDefault();
          stopAutoplay();

          const direction = accumulatedDeltaY > 0 ? 1 : -1;
          animateTo(Math.round(posRef.current) + direction);
          resetAutoplayProgress();
          accumulatedDeltaY = 0;

          setTimeout(() => {
            if (!isHoveredRef.current && isVisibleRef.current) {
              startAutoplay();
            }
          }, 1500);
        }
      }
    };

    // --- NATIVE TOUCH HANDLERS (Smooth mobile & touchscreen finger swiping) ---
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartPos = 0;
    let touchLastX = 0;
    let touchVelocity = 0;
    let isTouchActive = false;

    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchLastX = touch.clientX;
      touchStartPos = posRef.current;
      touchVelocity = 0;
      isTouchActive = true;
      stopAutoplay();

      const { gsap } = motion();
      gsap.killTweensOf(posRef);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isTouchActive) return;
      const touch = e.touches[0];
      if (!touch) return;

      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;

      // When horizontal swipe is dominant, prevent native page vertical scroll and drag cards 1:1
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 6) {
        if (e.cancelable) e.preventDefault();

        const isMobile = window.innerWidth < 768;
        const cardEl = cardRefs.current[0];
        const cardWidth = cardEl?.offsetWidth || (isMobile ? window.innerWidth * 0.78 : 420);
        const xFactor = isMobile ? 0.5 : 0.64;

        posRef.current = touchStartPos - deltaX / (cardWidth * xFactor);
        updateDeck(posRef.current);

        touchVelocity = touch.clientX - touchLastX;
        touchLastX = touch.clientX;
      }
    };

    const onTouchEnd = () => {
      if (!isTouchActive) return;
      isTouchActive = false;

      const momentum = -touchVelocity * 0.12;
      const target = Math.round(posRef.current + momentum);
      animateTo(target);
      resetAutoplayProgress();

      setTimeout(() => {
        if (!isHoveredRef.current && isVisibleRef.current) {
          startAutoplay();
        }
      }, 1500);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: false });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    stage.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      stage.removeEventListener("touchcancel", onTouchEnd);
      if (wheelTimeout) clearTimeout(wheelTimeout);
    };
  }, [animateTo, resetAutoplayProgress, startAutoplay, stopAutoplay, updateDeck]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      animateTo(Math.round(posRef.current) + 1);
      resetAutoplayProgress();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      animateTo(Math.round(posRef.current) - 1);
      resetAutoplayProgress();
    }
  };

  // IntersectionObserver to pause autoplay when off-screen
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          startAutoplay();
        } else {
          stopAutoplay();
        }
      },
      { threshold: 0.2 },
    );

    obs.observe(sec);
    return () => {
      obs.disconnect();
      stopAutoplay();
    };
  }, [startAutoplay, stopAutoplay]);

  // GSAP Entrance Animation on scroll enter (no pin, no scrub)
  useGsap(sectionRef, (g, reduced) => {
    updateDeck(posRef.current);

    if (reduced) return;

    // Heading mask-up reveal
    g.from(".deck-head .mw", {
      yPercent: 115,
      duration: 1.0,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
      },
    });

    // Fan-out entrance: cards fly out of a stacked pile at center
    const cards = cardRefs.current.filter(Boolean);
    g.fromTo(
      cards,
      {
        y: 120,
        scale: 0.7,
        opacity: 0,
      },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.08,
        onComplete: () => {
          updateDeck(posRef.current);
        },
        scrollTrigger: {
          trigger: deckStageRef.current,
          start: "top 80%",
          once: true,
        },
      },
    );
  });

  // Handle window resize for card width responsive calculations
  useEffect(() => {
    const handleResize = () => updateDeck(posRef.current);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updateDeck]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-theme="navy"
      className="relative bg-[#071B2F] text-white py-28 md:py-[120px] overflow-hidden select-none"
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        {/* ============================================================== */}
        {/* TOP ROW: Label + Headline + Circular Arrow Buttons              */}
        {/* ============================================================== */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-widest text-[#F7941D]">
              <span className="w-5 h-[1.5px] bg-[#F7941D]" />
              <span>SELECTED WORK</span>
            </div>
            <h2 className="deck-head text-[clamp(2.2rem,5vw,4rem)] font-extrabold tracking-tight text-white leading-[1.05]">
              {["Projects", "we", "are", "proud", "of."].map((w, i) => (
                <span
                  key={i}
                  className="inline-block overflow-hidden mr-[0.24em] last:mr-0 align-top"
                >
                  <span className="mw inline-block will-change-transform">{w}</span>
                </span>
              ))}
            </h2>
          </div>

          {/* Navigation Controls: Circular Magnetic Arrows */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                animateTo(Math.round(posRef.current) - 1);
                resetAutoplayProgress();
              }}
              data-cursor="Prev"
              data-magnetic
              aria-label="Previous project"
              className="btn-magnetic grid size-12 place-items-center rounded-full border border-white/30 bg-transparent text-white transition-all duration-300 hover:border-[#F7941D] hover:bg-[#F7941D] hover:text-[#071B2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D]"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                animateTo(Math.round(posRef.current) + 1);
                resetAutoplayProgress();
              }}
              data-cursor="Next"
              data-magnetic
              aria-label="Next project"
              className="btn-magnetic grid size-12 place-items-center rounded-full border border-white/30 bg-transparent text-white transition-all duration-300 hover:border-[#F7941D] hover:bg-[#F7941D] hover:text-[#071B2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D]"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* CENTER: THE FAN DECK STAGE                                     */}
        {/* ============================================================== */}
        <div
          ref={deckStageRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onMouseEnter={() => {
            isHoveredRef.current = true;
            stopAutoplay();
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            startAutoplay();
          }}
          onFocus={() => {
            isFocusedRef.current = true;
            stopAutoplay();
          }}
          onBlur={() => {
            isFocusedRef.current = false;
            startAutoplay();
          }}
          data-cursor="Drag"
          aria-label="Interactive project card deck. Swipe, drag or use arrow keys."
          className="relative my-10 md:my-14 h-[440px] sm:h-[480px] md:h-[56vh] min-h-[420px] max-h-[560px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D]/60 rounded-2xl touch-pan-y"
          style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
        >
          {CLIENT_PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => handleCardClick(idx)}
              className="card-deck-item absolute w-[82vw] sm:w-[60vw] md:w-[clamp(340px,36vw,540px)] rounded-[8px] border border-white/[0.14] bg-[#071B2F] shadow-[0_30px_60px_rgba(0,0,0,0.45)] overflow-hidden will-change-transform transition-shadow duration-300 hover:shadow-[0_40px_80px_rgba(0,0,0,0.6)] flex flex-col"
              style={{
                transformOrigin: "center 85%",
              }}
            >
              {/* Focused Card 2px Top Orange Highlight Bar */}
              <div
                className="card-top-bar absolute top-0 inset-x-0 h-[2px] bg-[#F7941D] z-20 pointer-events-none transition-opacity duration-300"
                style={{ opacity: 0 }}
              />

              {/* High-Resolution Sharp Mockup Image (Full 16:9 - Never cropped or zoomed) */}
              <div className="relative w-full aspect-[16/9] bg-[#071B2F] flex items-center justify-center overflow-hidden">
                <img
                  src={proj.image}
                  alt={`${proj.title} Showcase`}
                  width={1024}
                  height={576}
                  loading={idx === 0 ? "eager" : "lazy"}
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.src = proj.fallbackImage;
                  }}
                  className="size-full object-contain pointer-events-none select-none"
                  style={{ imageRendering: "auto" }}
                />
              </div>

              {/* Thin Bottom Caption Strip (Sits under the image without covering badges) */}
              <div className="w-full h-10 bg-[#071B2F] border-t border-white/10 px-4 flex items-center justify-between z-10 pointer-events-none shrink-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#F7941D]">{proj.num}</span>
                  <span className="text-sm font-semibold text-white tracking-wide truncate max-w-[200px] sm:max-w-[280px]">
                    {proj.title}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase text-white/50 tracking-wider hidden sm:inline">
                  {(proj.category.split("&")[0] ?? proj.category).trim()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ============================================================== */}
        {/* BELOW THE DECK: ACTIVE PROJECT DETAILS (Mask-Up Text Swap)     */}
        {/* ============================================================== */}
        <div
          ref={detailsRef}
          className="mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-white/10 pt-8"
        >
          {/* Outlined Numeral */}
          <div className="lg:col-span-2 overflow-hidden">
            <div
              className="detail-swap-item font-display font-extrabold tracking-tighter select-none will-change-transform"
              style={{
                fontSize: "clamp(3.5rem, 6vw, 5.5rem)",
                lineHeight: 1,
                WebkitTextStroke: "1.5px #F7941D",
                color: "transparent",
              }}
            >
              {displayProj.num}
            </div>
          </div>

          {/* Title, Category & Description */}
          <div className="lg:col-span-7 space-y-3">
            <div className="overflow-hidden">
              <p className="detail-swap-item font-mono text-xs uppercase tracking-widest text-[#F7941D] font-bold will-change-transform">
                {displayProj.category}
              </p>
            </div>

            <div className="overflow-hidden">
              <h3 className="detail-swap-item font-display text-[clamp(2rem,4vw,3.5rem)] font-extrabold text-white tracking-tight leading-[1.05] will-change-transform">
                {displayProj.title}
              </h3>
            </div>

            <div className="overflow-hidden">
              <p className="detail-swap-item max-w-[640px] font-sans text-sm sm:text-base text-[#FAF4EE]/80 leading-relaxed will-change-transform">
                {displayProj.description}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="lg:col-span-3 flex lg:justify-end items-center pt-2 overflow-hidden">
            <div className="detail-swap-item will-change-transform">
              {displayProj.hasLiveUrl && displayProj.liveUrl ? (
                <a
                  href={displayProj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  data-cursor="Open"
                  className="btn-magnetic group inline-flex items-center gap-2.5 rounded-full bg-[#F7941D] px-7 py-3.5 text-sm font-bold text-[#071B2F] shadow-lg transition-all duration-300 hover:bg-[#ff9e2e] hover:shadow-[0_0_24px_rgba(247,148,29,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B2F]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs sm:text-sm font-semibold text-white/50 cursor-not-allowed select-none"
                >
                  <span>Case study coming soon</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM-LEFT: Progress Indicator "01 / 03" with Autoplay Bar    */}
        {/* ============================================================== */}
        <div className="mt-12 flex items-center gap-4">
          <span className="font-mono text-xs font-bold text-[#F7941D] tracking-wider">
            0{activeIdx + 1} / 0{CLIENT_PROJECTS.length}
          </span>
          <div className="w-28 h-[2px] bg-white/20 rounded-full overflow-hidden relative">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-[#F7941D] origin-left shadow-[0_0_8px_rgba(247,148,29,0.9)]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>

      {/* Feather Blend into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 md:h-36 bg-gradient-to-b from-transparent via-[#F8F5EF]/50 to-[#F8F5EF] z-30" />
    </section>
  );
}
