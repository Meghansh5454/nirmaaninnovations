import { useState, useRef, useEffect } from "react";
import {
  HeartPulse,
  Globe,
  Code2,
  Zap,
  Megaphone,
  Layers,
  ArrowUpRight,
  Smartphone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useGsap, motion, EASE } from "@/lib/motion";
import { Eyebrow } from "./Split";
import { SplitReveal } from "@/components/motion/MotionKit";
import { scrollToId } from "./Shell";

interface CapabilityNode {
  id: string;
  num?: string;
  title: string;
  shortLabel: string;
  category: "product" | "service";
  categoryLabel: string;
  subtitle: string;
  tags: string;
  cta: string;
  icon: typeof Globe;
  // Canvas coordinates (% of container)
  x: number;
  y: number;
  // Position on the mobile tree stage (% of container)
  mobileX: number;
  mobileY: number;
  zDepth: number; // translateZ in px
  // SVG coordinates on 1000x700 viewBox
  svgEnd: [number, number];
  svgControl?: [number, number];
  svgPath: string; // Smooth organic Bezier curve path
  href: string;
}

const CAPABILITY_NODES: CapabilityNode[] = [
  // 1. Website Development (Left, upper)
  {
    id: "web",
    num: "01",
    title: "Website Development",
    shortLabel: "Web Dev",
    category: "service",
    categoryLabel: "CORE SERVICE",
    subtitle: "Visually Powerful Websites",
    tags: "Web Design · E-commerce · Shopify",
    cta: "Digital Experiences →",
    icon: Globe,
    x: 20,
    y: 31,
    mobileX: 17,
    mobileY: 34.8,
    zDepth: 18,
    svgEnd: [302, 262],
    svgPath: "M 500 350 L 302 262",
    href: "services",
  },
  // 2. App Development (Left, lower)
  {
    id: "app",
    num: "02",
    title: "App Development",
    shortLabel: "App Dev",
    category: "service",
    categoryLabel: "CORE SERVICE",
    subtitle: "High-Performance Mobile Apps",
    tags: "iOS & Android · React Native · Flutter",
    cta: "Mobile Solutions →",
    icon: Smartphone,
    x: 20,
    y: 69,
    mobileX: 17,
    mobileY: 65.2,
    zDepth: 18,
    svgEnd: [302, 438],
    svgPath: "M 500 350 L 302 438",
    href: "services",
  },
  // 3. Digital Marketing (Bottom)
  {
    id: "marketing",
    num: "03",
    title: "Digital Marketing",
    shortLabel: "Marketing",
    category: "service",
    categoryLabel: "CORE SERVICE",
    subtitle: "Brands That Stand Out",
    tags: "Social Media · Branding · Digital Campaigns",
    cta: "Brand Growth →",
    icon: Megaphone,
    x: 50,
    y: 83,
    mobileX: 50,
    mobileY: 84.3,
    zDepth: 18,
    svgEnd: [500, 515],
    svgPath: "M 500 350 L 500 515",
    href: "services",
  },
  // 4. WhatsApp Automation (Right, lower)
  {
    id: "whatsapp",
    num: "04",
    title: "WhatsApp Automation & API Integration",
    shortLabel: "WhatsApp",
    category: "service",
    categoryLabel: "CORE SERVICE",
    subtitle: "Connected Business Workflows",
    tags: "WhatsApp Business API · Workflow Automation · Integrations",
    cta: "Smart Automation →",
    icon: Zap,
    x: 80,
    y: 69,
    mobileX: 83,
    mobileY: 65.2,
    zDepth: 18,
    svgEnd: [698, 438],
    svgPath: "M 500 350 L 698 438",
    href: "services",
  },
  // 5. Custom Digital Solutions (Right, upper)
  {
    id: "custom",
    num: "05",
    title: "Custom Digital Solutions",
    shortLabel: "Custom",
    category: "service",
    categoryLabel: "CORE SERVICE",
    subtitle: "Technology Built Around Your Needs",
    tags: "KOT Systems · Business Tools · Custom Platforms",
    cta: "Tailored Innovation →",
    icon: Layers,
    x: 80,
    y: 31,
    mobileX: 83,
    mobileY: 34.8,
    zDepth: 18,
    svgEnd: [698, 262],
    svgPath: "M 500 350 L 698 262",
    href: "services",
  },
  // 6. RaktMap (Top)
  {
    id: "raktmap",
    num: "",
    title: "RaktMap",
    shortLabel: "RaktMap",
    category: "product",
    categoryLabel: "OUR PRODUCT",
    subtitle: "Real-Time Blood Donor Coordination",
    tags: "Emergency Response · Live Donor Tracking",
    cta: "Explore Product →",
    icon: HeartPulse,
    x: 50,
    y: 17,
    mobileX: 50,
    mobileY: 15.7,
    zDepth: 18,
    svgEnd: [500, 185],
    svgPath: "M 500 350 L 500 185",
    href: "raktmap",
  },
];

const MOBILE_STAGE_HEIGHT = 820;

export function Gateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [mobileScale, setMobileScale] = useState(0.36);

  const fallbackNode = CAPABILITY_NODES[0]!;
  const activeNodeId = selectedNode || fallbackNode.id;
  const activeNode = CAPABILITY_NODES.find((n) => n.id === activeNodeId) ?? fallbackNode;
  const ActiveIcon = activeNode.icon;

  const currentIndex = Math.max(
    0,
    CAPABILITY_NODES.findIndex((n) => n.id === activeNodeId),
  );
  const handlePrev = () => {
    const prev = (currentIndex - 1 + CAPABILITY_NODES.length) % CAPABILITY_NODES.length;
    setSelectedNode(CAPABILITY_NODES[prev]!.id);
  };
  const handleNext = () => {
    const next = (currentIndex + 1) % CAPABILITY_NODES.length;
    setSelectedNode(CAPABILITY_NODES[next]!.id);
  };

  // Fit the 1000px-wide mobile tree to its container. Observing the container (not the window)
  // keeps it correct when the pinned section changes width after a resize or phone rotation.
  useEffect(() => {
    const container = mobileContainerRef.current;
    if (!container) return;
    const updateScale = () => {
      const w = container.clientWidth;
      if (w > 0) setMobileScale(Math.min(0.72, (w - 16) / 1000));
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // The tree's height follows its scale, so re-measure the pinned section after it changes
  useEffect(() => {
    const timer = setTimeout(() => motion().ScrollTrigger.refresh(), 250);
    return () => clearTimeout(timer);
  }, [mobileScale]);

  // Tiny Mouse-Parallax on Desktop Stage
  useEffect(() => {
    const stage = stageRef.current;
    if (
      !stage ||
      window.innerWidth < 1024 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const { gsap } = motion();

    const rotX = gsap.quickTo(stage, "rotationX", { duration: 0.5, ease: "power2.out" });
    const rotY = gsap.quickTo(stage, "rotationY", { duration: 0.5, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rotX(-y * 6);
      rotY(x * 6);
    };

    const handleMouseLeave = () => {
      rotX(0);
      rotY(0);
    };

    stage.addEventListener("mousemove", handleMouseMove);
    stage.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      stage.removeEventListener("mousemove", handleMouseMove);
      stage.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Desktop ScrollTrigger Tree Branch Growth (~200vh pin)
  useGsap(sectionRef, (g, reduced) => {
    if (reduced) return;

    const mm = g.matchMedia();

    // Desktop Pinned Tree Growth Sequence (~200vh)
    mm.add("(min-width: 1024px)", () => {
      const pinTl = g.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=120%", // ~200vh total height
          pin: true,
          pinSpacing: true,
          scrub: 1,
        },
      });

      // 1. Central Hub enters
      pinTl.fromTo(
        ".tree-hub",
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, ease: "power2.out", duration: 0.5 },
        0,
      );

      // 2. Branches grow outward via stroke-dashoffset scrub
      pinTl.fromTo(
        ".tree-branch-path",
        { strokeDashoffset: 450 },
        { strokeDashoffset: 0, stagger: 0.08, ease: "none", duration: 1.2 },
        0.2,
      );

      // 3. Nodes reveal sequentially as branches reach them
      pinTl.fromTo(
        ".tree-node-card",
        { scale: 0.8, opacity: 0, y: 15 },
        { scale: 1, opacity: 1, y: 0, stagger: 0.08, ease: "back.out(1.4)", duration: 0.6 },
        0.5,
      );
    });

    // Mobile Pinned Tree Growth Sequence (~180vh scroll scrub like laptop)
    mm.add("(max-width: 1023px)", () => {
      const pinTlMobile = g.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          // On short screens, wait until the whole tree and info card are visible
          start: () =>
            (sectionRef.current?.offsetHeight ?? 0) > window.innerHeight
              ? "bottom bottom"
              : "top top",
          invalidateOnRefresh: true,
          end: "+=120%",
          pin: true,
          pinSpacing: true,
          scrub: 1,
        },
      });

      // 1. Central Hub enters
      pinTlMobile.fromTo(
        ".tree-mobile-hub-node",
        { scale: 0.65, opacity: 0 },
        { scale: 1, opacity: 1, ease: "power2.out", duration: 0.5 },
        0,
      );

      // 2. Branches grow outward via stroke-dashoffset scrub
      pinTlMobile.fromTo(
        ".tree-mobile-branch-path",
        { strokeDashoffset: 450 },
        { strokeDashoffset: 0, stagger: 0.08, ease: "none", duration: 1.2 },
        0.2,
      );

      // 3. Nodes reveal sequentially as branches reach them
      pinTlMobile.fromTo(
        ".tree-mobile-node-card",
        { scale: 0.8, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, stagger: 0.08, ease: "back.out(1.4)", duration: 0.6 },
        0.5,
      );
    });
  });

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      data-theme="navy"
      className="relative bg-[#071B2F] text-white pt-24 pb-10 md:py-16 overflow-hidden min-h-screen flex flex-col justify-between"
    >
      {/* Background Architectural Mesh & Glow */}
      <div className="ambient-mesh absolute inset-0 opacity-45 pointer-events-none" />
      <div aria-hidden className="grain-grid absolute inset-0 opacity-20 pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FB923C]/30 bg-[#FB923C]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FB923C]">
            <span className="size-2 rounded-full bg-[#FB923C] animate-ping" />
            The Architecture of Innovation
          </div>

          <h2 className="mt-4 text-[clamp(2.4rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1]">
            <SplitReveal text="What We Provide" as="span" />
          </h2>

          <p className="mt-4 text-sm md:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
            From digital platforms to intelligent systems, we bring ideas, engineering and
            innovation together to create meaningful solutions.
          </p>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP TREE BRANCH STAGE (min-width: 1024px)                  */}
        {/* ============================================================== */}
        <div className="hidden lg:block relative mx-auto mt-12 h-[720px] max-w-6xl">
          <div
            ref={stageRef}
            style={{ perspective: 1200, transformStyle: "preserve-3d" }}
            className="relative size-full rounded-3xl border border-white/10 bg-[#0B2A4A]/40 p-4 shadow-2xl backdrop-blur-xl will-change-transform overflow-hidden"
          >
            {/* Concentric Guide Rings - Centered in Middle */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="size-[520px] rounded-full border border-dashed border-white/10" />
              <div className="absolute size-[360px] rounded-full border border-dashed border-[#FB923C]/15" />
              <div className="absolute size-[210px] rounded-full border border-[#FB923C]/25" />
            </div>

            {/* SVG Tree Branches with Scroll-Scrubbed stroke-dashoffset */}
            <svg
              className="absolute inset-0 size-full pointer-events-none"
              viewBox="0 0 1000 700"
              preserveAspectRatio="none"
            >
              <defs>
                <filter id="orange-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {CAPABILITY_NODES.map((node) => {
                const isClicked = selectedNode === node.id;
                const d = node.svgPath;
                const lineColor = isClicked ? "#F7941D" : "#FB923C";

                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                    className="pointer-events-auto cursor-pointer"
                  >
                    {/* Transparent Clickable Hit Area */}
                    <path d={d} fill="none" stroke="transparent" strokeWidth={28} />

                    {/* Branch Curve Line: orange when clicked, darker light orange when not clicked */}
                    <path
                      d={d}
                      fill="none"
                      stroke={lineColor}
                      strokeWidth={isClicked ? 4 : 1.75}
                      strokeOpacity={isClicked ? 1 : 0.65}
                      strokeDasharray={450}
                      strokeDashoffset={0}
                      className="tree-branch-path transition-all duration-300"
                      style={{
                        filter: isClicked
                          ? "drop-shadow(0 0 8px #F7941D) drop-shadow(0 0 16px rgba(247, 148, 29, 0.95))"
                          : "drop-shadow(0 0 2px rgba(251, 146, 60, 0.45))",
                      }}
                    />

                    {/* Endpoint Anchor Dot */}
                    <circle
                      cx={node.svgEnd[0]}
                      cy={node.svgEnd[1]}
                      r={isClicked ? 6.5 : 3.5}
                      fill={lineColor}
                      fillOpacity={isClicked ? 1 : 0.75}
                      className="transition-all duration-300"
                      style={{
                        filter: isClicked
                          ? "drop-shadow(0 0 8px #F7941D)"
                          : "drop-shadow(0 0 2px rgba(251, 146, 60, 0.5))",
                      }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Central Nirmaan Innovations Hub Node - Centered in Middle */}
            <div className="tree-hub absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 will-change-transform">
              <div className="absolute -inset-4 rounded-full bg-[#F7941D]/20 blur-xl animate-pulse" />
              <div className="relative flex size-44 flex-col items-center justify-center rounded-full border-2 border-[#FB923C]/40 bg-[#071B2F] p-4 text-center shadow-2xl transition-all duration-300 hover:scale-105 hover:border-[#F7941D]">
                <div className="flex size-16 items-center justify-center rounded-full bg-white p-2.5 shadow-md border-2 border-white/90">
                  <img
                    src="/nirmaan-icon.png"
                    alt="Nirmaan Innovations"
                    className="size-full object-contain"
                  />
                </div>
                <div className="mt-2 text-center">
                  <span className="font-display text-[11px] font-bold tracking-widest text-white uppercase block leading-tight">
                    NIRMAAN
                  </span>
                  <span className="font-display text-xs font-extrabold tracking-wider text-[#FB923C] block leading-tight">
                    INNOVATIONS
                  </span>
                </div>
              </div>
            </div>

            {/* Capability Branch Nodes (Positioned with Z-Depth) */}
            {CAPABILITY_NODES.map((node) => {
              const Icon = node.icon;
              const isClicked = selectedNode === node.id;
              const isAnyActive = selectedNode !== null;

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                  onFocus={() => setSelectedNode(node.id)}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: `translate(-50%, -50%) translateZ(${node.zDepth}px) scale(${isClicked ? 1.05 : 1})`,
                    opacity: isClicked ? 1 : isAnyActive ? 0.75 : 1,
                  }}
                  className={`tree-node-card group absolute z-10 w-[232px] h-[134px] flex flex-col justify-between rounded-2xl border p-3 shadow-xl backdrop-blur-md transition-all duration-300 will-change-transform cursor-pointer ${isClicked
                      ? "border-[#F7941D] bg-[#071B2F] shadow-[0_0_35px_rgba(247,148,29,0.5)] ring-2 ring-[#F7941D]"
                      : "border-[#FB923C]/30 bg-[#0B2A4A]/80 hover:border-[#FB923C]/70 hover:scale-[1.02]"
                    }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors ${isClicked
                          ? "bg-[#F7941D] text-white shadow-[0_0_12px_rgba(247,148,29,0.7)]"
                          : "bg-[#FB923C]/15 text-[#FB923C] group-hover:bg-[#FB923C] group-hover:text-[#071B2F]"
                        }`}
                    >
                      <Icon className="size-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`font-mono text-[9px] uppercase tracking-wider font-bold transition-colors ${isClicked ? "text-[#F7941D]" : "text-[#FB923C]"
                            }`}
                        >
                          {node.num ? `${node.num} · ` : ""}
                          {node.categoryLabel}
                        </span>
                        <ArrowUpRight className="size-3 text-white/50 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </div>

                      <div className="h-[32px] flex items-center mt-0.5">
                        <h4
                          className={`font-display text-[12.5px] font-bold text-white transition-colors leading-tight line-clamp-2 ${isClicked ? "text-[#F7941D]" : "group-hover:text-[#FB923C]"
                            }`}
                        >
                          {node.title}
                        </h4>
                      </div>

                      <p className="mt-0.5 text-[10px] font-semibold text-white/95 leading-tight truncate">
                        {node.subtitle}
                      </p>

                      <p className="mt-0.5 text-[8.5px] text-white/60 leading-tight truncate">
                        {node.tags}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end border-t border-white/10 pt-1.5 text-[9.5px]">
                    <a
                      href={`#${node.href}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(node.href);
                      }}
                      className={`font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform ${isClicked ? "text-[#F7941D] underline" : "text-[#FB923C] hover:underline"
                        }`}
                    >
                      <span>{node.cta}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE TREE: SAME LAYOUT, LARGE COMPACT CARDS (<lg)            */}
        {/* ============================================================== */}
        <div className="lg:hidden mt-6 relative mx-auto w-full max-w-lg">
          {/* Auto-scaling Viewport Container */}
          <div
            ref={mobileContainerRef}
            className="relative w-full rounded-3xl border border-white/10 bg-[#0B2A4A]/40 p-2 shadow-2xl backdrop-blur-xl overflow-hidden flex flex-col items-center"
          >
            {/* Scaled 1000x820 tree stage; full details show in the card below */}
            <div
              style={{
                width: 1000,
                height: MOBILE_STAGE_HEIGHT,
                transform: `scale(${mobileScale})`,
                transformOrigin: "top center",
                marginBottom: `-${Math.round(MOBILE_STAGE_HEIGHT * (1 - mobileScale))}px`,
              }}
              className="relative shrink-0 will-change-transform"
            >
              {/* Concentric Guide Rings */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="size-[520px] rounded-full border border-dashed border-white/10" />
                <div className="absolute size-[360px] rounded-full border border-dashed border-[#FB923C]/15" />
                <div className="absolute size-[210px] rounded-full border border-[#FB923C]/25" />
              </div>

              {/* SVG Tree Branches with Smooth Curved Lanes */}
              <svg
                className="absolute inset-0 size-full pointer-events-none"
                viewBox="0 0 1000 700"
                preserveAspectRatio="none"
              >
                {CAPABILITY_NODES.map((node) => {
                  const isClicked = activeNodeId === node.id;
                  const d = node.svgPath;
                  const lineColor = isClicked ? "#F7941D" : "#FB923C";

                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNode(node.id)}
                      className="pointer-events-auto cursor-pointer"
                    >
                      {/* Transparent Clickable Hit Area */}
                      <path d={d} fill="none" stroke="transparent" strokeWidth={36} />

                      {/* Branch Curve Line */}
                      <path
                        d={d}
                        fill="none"
                        stroke={lineColor}
                        strokeWidth={isClicked ? 7 : 4}
                        strokeOpacity={isClicked ? 1 : 0.65}
                        strokeDasharray={450}
                        strokeDashoffset={0}
                        className="tree-mobile-branch-path transition-all duration-300"
                        style={{
                          filter: isClicked
                            ? "drop-shadow(0 0 8px #F7941D) drop-shadow(0 0 16px rgba(247, 148, 29, 0.95))"
                            : "drop-shadow(0 0 2px rgba(251, 146, 60, 0.45))",
                        }}
                      />

                      {/* Endpoint Anchor Dot */}
                      <circle
                        cx={node.svgEnd[0]}
                        cy={node.svgEnd[1]}
                        r={isClicked ? 10 : 7}
                        fill={lineColor}
                        fillOpacity={isClicked ? 1 : 0.75}
                        className="transition-all duration-300"
                        style={{
                          filter: isClicked ? "drop-shadow(0 0 8px #F7941D)" : undefined,
                        }}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central Nirmaan Innovations Hub Node */}
              <div className="tree-mobile-hub-node absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 will-change-transform">
                <div className="absolute -inset-4 rounded-full bg-[#F7941D]/25 blur-xl animate-pulse" />
                <div className="relative flex size-60 flex-col items-center justify-center rounded-full border-2 border-[#FB923C]/50 bg-[#071B2F] p-4 text-center shadow-2xl transition-all duration-300 hover:scale-105 hover:border-[#F7941D]">
                  <div className="flex size-24 items-center justify-center rounded-full bg-white p-2.5 shadow-md border-2 border-white/90">
                    <img
                      src="/nirmaan-icon.png"
                      alt="Nirmaan Innovations"
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <span className="font-display text-[20px] font-bold tracking-widest text-white uppercase block leading-tight">
                      NIRMAAN
                    </span>
                    <span className="font-display text-[21px] font-extrabold tracking-wider text-[#FB923C] block leading-tight">
                      INNOVATIONS
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Capability Cards */}
              {CAPABILITY_NODES.map((node) => {
                const Icon = node.icon;
                const isClicked = activeNodeId === node.id;

                return (
                  <button
                    type="button"
                    key={node.id}
                    onClick={() => setSelectedNode(node.id)}
                    aria-label={node.title}
                    aria-pressed={isClicked}
                    style={{
                      left: `${node.mobileX}%`,
                      top: `${node.mobileY}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`tree-mobile-node-card absolute z-10 flex h-[176px] w-[286px] flex-col items-center justify-center gap-3 rounded-[36px] border-[3px] shadow-xl transition-colors duration-300 will-change-transform touch-manipulation ${
                      isClicked
                        ? "border-[#F7941D] bg-[#071B2F] shadow-[0_0_45px_rgba(247,148,29,0.5)]"
                        : "border-[#FB923C]/35 bg-[#0B2A4A]"
                    }`}
                  >
                    <span
                      className={`flex size-[72px] items-center justify-center rounded-[22px] transition-colors ${
                        isClicked ? "bg-[#F7941D] text-white" : "bg-[#FB923C]/15 text-[#FB923C]"
                      }`}
                    >
                      <Icon className="size-10" />
                    </span>
                    <span className="font-display text-[37px] font-bold leading-none text-white">
                      {node.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Interactive Spotlight Card (Full-size readable info for active node) */}
            <div className="relative z-30 mt-3 w-full px-1">
              <div className="flex items-center justify-between mb-2 px-1">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#F7941D] animate-ping" />
                  <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#FB923C]">
                    Tap node or use arrows
                  </span>
                </div>
                <span className="font-mono text-[11px] text-white/60">
                  {currentIndex + 1} / {CAPABILITY_NODES.length}
                </span>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#F7941D]/40 bg-gradient-to-b from-[#0B2A4A] to-[#071B2F] p-3.5 sm:p-4 shadow-xl backdrop-blur-xl">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 sm:size-11 shrink-0 items-center justify-center rounded-xl bg-[#F7941D] text-white shadow-[0_0_14px_rgba(247,148,29,0.5)]">
                      <ActiveIcon className="size-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[9.5px] sm:text-[10px] uppercase font-bold tracking-wider text-[#FB923C] block">
                        {activeNode.num ? `${activeNode.num} · ` : ""}
                        {activeNode.categoryLabel}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-bold text-white leading-tight">
                        {activeNode.title}
                      </h3>
                    </div>
                  </div>

                  {/* Navigation Controls */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous capability"
                      className="flex size-7 sm:size-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white active:bg-white/20 transition-colors"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next capability"
                      className="flex size-7 sm:size-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white active:bg-white/20 transition-colors"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-xs text-white/90 leading-relaxed font-medium">
                  {activeNode.subtitle}
                </p>

                <div className="mt-2 flex flex-wrap gap-1">
                  {activeNode.tags.split(" · ").map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[9.5px] font-mono text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-xs">
                  <span className="text-[10px] text-white/50">Explore in detail</span>
                  <a
                    href={`#${activeNode.href}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(activeNode.href);
                    }}
                    className="inline-flex items-center gap-1 font-bold text-[#F7941D] hover:underline"
                  >
                    <span>{activeNode.cta}</span>
                    <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
