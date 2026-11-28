// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Lenis from "lenis";
// import { useLayoutEffect, useEffect, useState, type RefObject } from "react";

// let registered = false;

// export const DURATION = {
//   micro: 0.3,
//   reveal: 0.9,
//   section: 1.2,
// };

// export const STAGGER = {
//   tight: 0.06,
//   normal: 0.08,
//   relaxed: 0.12,
// };

// export const EASE = {
//   primary: "power3.out",
//   cinematic: "expo.out",
//   smooth: "power2.out",
// };

// /** Initialize GSAP plugins and defaults */
// export function motion() {
//   if (!registered && typeof window !== "undefined") {
//     gsap.registerPlugin(ScrollTrigger);
//     gsap.defaults({ ease: EASE.primary, duration: DURATION.reveal });
//     registered = true;
//   }
//   return { gsap, ScrollTrigger };
// }

// /** Check if user requested reduced motion */
// export const prefersReduced = () =>
//   typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// /** Scoped GSAP context bound to a ref, cleaned up on unmount. */
// export function useGsap(
//   ref: RefObject<HTMLElement | null>,
//   fn: (g: typeof gsap, reduced: boolean) => void,
//   deps: unknown[] = [],
// ) {
//   useIso(() => {
//     if (!ref.current) return;
//     const { gsap: g } = motion();
//     const ctx = g.context(() => fn(g, prefersReduced()), ref.current);
//     return () => ctx.revert();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, deps);
// }

// /** Standard masked heading reveal for `.mw` word spans inside `scope`. */
// export function maskReveal(
//   g: typeof gsap,
//   targets: string | Element | Element[],
//   trigger: Element | string,
//   opts: gsap.TweenVars = {},
// ) {
//   return g.from(targets, {
//     yPercent: 110,
//     duration: DURATION.reveal,
//     ease: EASE.cinematic,
//     stagger: STAGGER.tight,
//     scrollTrigger: { trigger, start: "top 85%" },
//     ...opts,
//   });
// }

// /** Hook for smooth Lenis scrolling synchronized directly with GSAP ScrollTrigger */
// export function useSmoothScroll() {
//   useEffect(() => {
//     if (typeof window === "undefined") return;
//     const { gsap: g, ScrollTrigger: ST } = motion();

//     if (prefersReduced()) return;

//     const lenis = new Lenis({
//       duration: 1.15,
//       easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // exponential ease-out
//       smoothWheel: true,
//     });

//     (window as unknown as { __lenis: Lenis }).__lenis = lenis;

//     lenis.on("scroll", ST.update);
//     const tick = (time: number) => lenis.raf(time * 1000);
//     g.ticker.add(tick);
//     g.ticker.lagSmoothing(0);

//     return () => {
//       g.ticker.remove(tick);
//       lenis.destroy();
//       delete (window as unknown as { __lenis?: Lenis }).__lenis;
//     };
//   }, []);
// }

// /** Hook to track global vertical scroll progress (0 to 1) */
// export function useScrollProgress(): number {
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     if (typeof window === "undefined") return;
//     const handleScroll = () => {
//       const scrollY = window.scrollY;
//       const total = document.documentElement.scrollHeight - window.innerHeight;
//       if (total <= 0) return;
//       setProgress(Math.min(1, Math.max(0, scrollY / total)));
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     handleScroll();
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return progress;
// }

// /** Hook to smoothly transition body background color between Navy (#071B2F) and Cream (#F8F5EF) */
// export function useThemeTransition() {
//   useEffect(() => {
//     if (typeof window === "undefined" || prefersReduced()) return;
//     const { ScrollTrigger: ST } = motion();

//     const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
//     if (!sections.length) return;

//     const triggers: ScrollTrigger[] = [];

//     sections.forEach((section) => {
//       const theme = section.getAttribute("data-theme");
//       const isNavy = theme === "navy";

//       const tr = ST.create({
//         trigger: section,
//         start: "top 50%",
//         end: "bottom 50%",
//         onEnter: () => {
//           document.body.style.transition =
//             "background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1), color 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
//           if (isNavy) {
//             document.body.style.backgroundColor = "#071B2F";
//             document.body.style.color = "#FFFFFF";
//           } else {
//             document.body.style.backgroundColor = "#F8F5EF";
//             document.body.style.color = "#071B2F";
//           }
//         },
//         onEnterBack: () => {
//           document.body.style.transition =
//             "background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1), color 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
//           if (isNavy) {
//             document.body.style.backgroundColor = "#071B2F";
//             document.body.style.color = "#FFFFFF";
//           } else {
//             document.body.style.backgroundColor = "#F8F5EF";
//             document.body.style.color = "#071B2F";
//           }
//         },
//       });
//       triggers.push(tr);
//     });

//     return () => {
//       triggers.forEach((t) => t.kill());
//       document.body.style.backgroundColor = "";
//       document.body.style.color = "";
//     };
//   }, []);
// }

// /** Hook to attach magnetic physics to elements with `data-magnetic` within a ref */
// export function useMagnetic(ref: RefObject<HTMLElement | null>, strength: number = 0.3) {
//   useEffect(() => {
//     if (prefersReduced() || !ref.current || !window.matchMedia("(hover: hover)").matches) return;
//     const { gsap: g } = motion();
//     const els = ref.current.querySelectorAll<HTMLElement>("[data-magnetic]");
//     const cleanups: (() => void)[] = [];

//     els.forEach((el) => {
//       const xTo = g.quickTo(el, "x", { duration: 0.4, ease: EASE.primary });
//       const yTo = g.quickTo(el, "y", { duration: 0.4, ease: EASE.primary });

//       const onMove = (e: MouseEvent) => {
//         const rect = el.getBoundingClientRect();
//         const relX = e.clientX - (rect.left + rect.width / 2);
//         const relY = e.clientY - (rect.top + rect.height / 2);
//         xTo(relX * strength);
//         yTo(relY * strength);
//       };

//       const onLeave = () => {
//         xTo(0);
//         yTo(0);
//       };

//       el.addEventListener("mousemove", onMove);
//       el.addEventListener("mouseleave", onLeave);
//       cleanups.push(() => {
//         el.removeEventListener("mousemove", onMove);
//         el.removeEventListener("mouseleave", onLeave);
//       });
//     });

//     return () => cleanups.forEach((c) => c());
//   }, [ref, strength]);
// }
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLayoutEffect, useEffect, useState, type RefObject } from "react";

let registered = false;

export const DURATION = {
  micro: 0.3,
  reveal: 0.9,
  section: 1.2,
};

export const STAGGER = {
  tight: 0.06,
  normal: 0.08,
  relaxed: 0.12,
};

export const EASE = {
  primary: "power3.out",
  cinematic: "expo.out",
  smooth: "power2.out",
};

/** Initialize GSAP plugins and defaults */
export function motion() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: EASE.primary, duration: DURATION.reveal });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/** Check if user requested reduced motion */
export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Scoped GSAP context bound to a ref, cleaned up on unmount. */
export function useGsap(
  ref: RefObject<HTMLElement | null>,
  fn: (g: typeof gsap, reduced: boolean) => void,
  deps: unknown[] = [],
) {
  useIso(() => {
    if (!ref.current) return;
    const { gsap: g } = motion();
    const ctx = g.context(() => fn(g, prefersReduced()), ref.current);
    return () => ctx.revert();
  }, deps);
}

/** Standard masked heading reveal for `.mw` word spans inside `scope`. */
export function maskReveal(
  g: typeof gsap,
  targets: string | Element | Element[],
  trigger: Element | string,
  opts: gsap.TweenVars = {},
) {
  return g.from(targets, {
    yPercent: 110,
    duration: DURATION.reveal,
    ease: EASE.cinematic,
    stagger: STAGGER.tight,
    scrollTrigger: { trigger, start: "top 85%" },
    ...opts,
  });
}

/** Hook for smooth Lenis scrolling synchronized directly with GSAP ScrollTrigger */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const { gsap: g, ScrollTrigger: ST } = motion();

    if (prefersReduced()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // exponential ease-out
      smoothWheel: true,
    });

    (window as unknown as { __lenis: Lenis }).__lenis = lenis;

    try {
      const nav = performance.getEntriesByType("navigation");
      const isReload =
        nav && nav.length > 0
          ? (nav[0] as PerformanceNavigationTiming).type === "reload"
          : (performance as unknown as { navigation?: { type: number } }).navigation?.type === 1;

      if (isReload) {
        window.scrollTo(0, 0);
        lenis.scrollTo(0, { immediate: true });
      }
    } catch {
      // ignore
    }

    lenis.on("scroll", ST.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    g.ticker.add(tick);
    g.ticker.lagSmoothing(0);

    return () => {
      g.ticker.remove(tick);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);
}

/** Hook to track global vertical scroll progress (0 to 1) */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setProgress(Math.min(1, Math.max(0, scrollY / total)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}

/** Hook to smoothly transition body background color between Navy (#071B2F) and Cream (#F8F5EF) */
export function useThemeTransition() {
  useEffect(() => {
    if (typeof window === "undefined" || prefersReduced()) return;
    const { ScrollTrigger: ST } = motion();

    const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
    if (!sections.length) return;

    const triggers: ScrollTrigger[] = [];

    sections.forEach((section) => {
      const theme = section.getAttribute("data-theme");
      const isNavy = theme === "navy";

      const tr = ST.create({
        trigger: section,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => {
          document.body.style.transition =
            "background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1), color 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
          if (isNavy) {
            document.body.style.backgroundColor = "#071B2F";
            document.body.style.color = "#FFFFFF";
          } else {
            document.body.style.backgroundColor = "#F8F5EF";
            document.body.style.color = "#071B2F";
          }
        },
        onEnterBack: () => {
          document.body.style.transition =
            "background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1), color 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
          if (isNavy) {
            document.body.style.backgroundColor = "#071B2F";
            document.body.style.color = "#FFFFFF";
          } else {
            document.body.style.backgroundColor = "#F8F5EF";
            document.body.style.color = "#071B2F";
          }
        },
      });
      triggers.push(tr);
    });

    return () => {
      triggers.forEach((t) => t.kill());
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    };
  }, []);
}

/** Hook to attach magnetic physics to elements with `data-magnetic` within a ref */
export function useMagnetic(ref: RefObject<HTMLElement | null>, strength: number = 0.3) {
  useEffect(() => {
    if (prefersReduced() || !ref.current || !window.matchMedia("(hover: hover)").matches) return;
    const { gsap: g } = motion();
    const els = ref.current.querySelectorAll<HTMLElement>("[data-magnetic]");
    const cleanups: (() => void)[] = [];

    els.forEach((el) => {
      const xTo = g.quickTo(el, "x", { duration: 0.4, ease: EASE.primary });
      const yTo = g.quickTo(el, "y", { duration: 0.4, ease: EASE.primary });

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * strength);
        yTo(relY * strength);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((c) => c());
  }, [ref, strength]);
}
