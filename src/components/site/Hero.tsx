import { useEffect, useRef } from "react";
import { useGsap, motion, prefersReduced } from "@/lib/motion";
import { Arrow } from "./Split";
import { scrollToId } from "./Shell";
import heroVideo from "@/assets/hero-bg.mp4";
import heroPoster from "@/assets/hero-bg-poster.jpg";

// Hero Component — Cinematic video banner & entrance narrative
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Preload the background video behind the preloader, then play it from the first frame
  // when the preloader lifts
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    let started = false;

    const play = () => {
      if (started && video.paused) video.play().catch(() => {});
    };
    const start = () => {
      if (started) return;
      started = true;
      video.currentTime = 0;
      play();
    };

    window.addEventListener("nirmaan:preloader-complete", start);
    // Retry if the browser blocked or delayed the first attempt
    video.addEventListener("canplay", play);
    window.addEventListener("pointerdown", play);

    // No preloader on screen (returning from another page): start right away
    if (!document.getElementById("nirmaan-preloader")) start();
    const timer = setTimeout(start, 7000);

    return () => {
      window.removeEventListener("nirmaan:preloader-complete", start);
      video.removeEventListener("canplay", play);
      window.removeEventListener("pointerdown", play);
      clearTimeout(timer);
    };
  }, []);

  // Synchronized entrance animation with Preloader
  useEffect(() => {
    if (prefersReduced()) return;

    const { gsap } = motion();
    let tl: gsap.core.Timeline | null = null;

    const playEntrance = () => {
      if (tl) return;
      tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(document.querySelectorAll("[data-nav] [data-logo]"), {
        opacity: 0,
        scale: 0.85,
        duration: 0.7,
      })
        .from(".hero-eyebrow", { y: -16, opacity: 0, duration: 0.7 }, 0.15)
        .from(".hero-line", { yPercent: 120, duration: 1.1, stagger: 0.12 }, 0.2)
        .from(".hero-sub", { y: 30, opacity: 0, duration: 0.8 }, 0.6)
        .from(".hero-cta-item", { y: 24, opacity: 0, stagger: 0.08, duration: 0.7 }, 0.75)
        .from(".hero-bg-img", { scale: 1.08, opacity: 0, duration: 1.6, ease: "power2.out" }, 0.1)
        .from(
          document.querySelectorAll("[data-nav] [data-navlink]"),
          { y: -12, opacity: 0, stagger: 0.04, duration: 0.5 },
          0.9,
        );
    };

    window.addEventListener("nirmaan:preloader-complete", playEntrance, { once: true });
    const timer = setTimeout(playEntrance, 7000);

    return () => {
      window.removeEventListener("nirmaan:preloader-complete", playEntrance);
      clearTimeout(timer);
      tl?.kill();
    };
  }, []);

  // Parallax on scroll
  useGsap(ref, (g, reduced) => {
    if (reduced) return;
    const mm = g.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      g.to(".hero-bg-img", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 1 },
      });
      g.to(".hero-copy", {
        y: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "20% top", end: "70% top", scrub: 1 },
      });
    });
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[#FAF4EE] pt-20 pb-10 sm:pt-24 sm:pb-12 md:pt-24 md:pb-12"
    >
      {/* Full Background Video & Artwork */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <video
          ref={videoRef}
          poster={heroPoster}
          preload="auto"
          loop
          muted
          playsInline
          className="hero-bg-img size-full object-cover object-[72%_center] md:object-[68%_center] lg:object-right-bottom will-change-transform"
        >
          <source src={heroVideo} type="video/mp4" />
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Soft subtle gradient overlay on mobile / left side to ensure perfect text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF4EE] via-[#FAF4EE]/85 to-transparent sm:via-[#FAF4EE]/60 md:via-[#FAF4EE]/30 lg:from-[#FAF4EE]/80 lg:via-transparent" />

        {/* Subtle feathered bottom blending gradient overlay melting video into next section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 md:h-24 bg-gradient-to-b from-transparent to-white/90" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <div className="hero-copy">
            {/* Tagline Eyebrow Badge */}
            <div className="hero-eyebrow mb-3.5 sm:mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#08284B]/15 bg-white/75 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#08284B] backdrop-blur-sm sm:px-4 sm:text-sm shadow-sm">
              <span className="size-2 shrink-0 rounded-full bg-[#EE851A] animate-pulse" />
              <span className="truncate sm:overflow-visible">
                Nirmaan Innovations — Where Ideas Find Their Digital Form.
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.15rem,4.2vw,3.85rem)] font-extrabold leading-[1.04] tracking-tight text-[#08284B]">
              {["Building", "What’s", "Next."].map((w, i) => (
                <span key={w} className="mask-line block">
                  <span className={`hero-line block ${i === 2 ? "text-[#EE851A]" : ""}`}>{w}</span>
                </span>
              ))}
            </h1>
            <p className="hero-sub mt-4 sm:mt-5 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-muted-foreground/95 md:text-[1.05rem]">
              We turn ambitious ideas into meaningful digital experiences, intelligent products and
              powerful technology solutions. From the first spark of an idea to its real-world
              impact, we build what moves businesses forward.
            </p>
            <div className="hero-cta mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <div className="hero-cta-item w-full sm:w-auto">
                <button
                  onClick={() => scrollToId("contact")}
                  data-cursor
                  className="btn-arrow inline-flex w-full sm:w-auto justify-center shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#EE851A] px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-[#d97310] hover:shadow-lg"
                >
                  Get Started <Arrow />
                </button>
              </div>
              <div className="hero-cta-item w-full sm:w-auto">
                <button
                  onClick={() => scrollToId("services")}
                  data-cursor
                  className="inline-flex w-full sm:w-auto justify-center shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#08284B]/20 bg-white/85 px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-[#08284B] shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:bg-[#08284B] hover:text-white"
                >
                  Explore What We Build
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
