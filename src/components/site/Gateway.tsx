import { useState, useRef, useEffect } from "react";
import {
  HeartPulse,
  MessageSquare,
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
  zDepth: number; // translateZ in px
  // SVG coordinates on 1000x700 viewBox
  svgEnd: [number, number];
  svgControl?: [number, number];
  svgPath: string; // Smooth organic Bezier curve path
  href: string;
}

const CAPABILITY_NODES: CapabilityNode[] = [
  // 1. Website Development (Top-Left)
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
    x: 23,
    y: 30,
    zDepth: 18,
    svgEnd: [330, 260],
    svgPath: "M 500 350 L 330 260",
    href: "services",
  },
  // 2. Nirmaan Gateway (Top-Center)
  {
    id: "gateway",
    num: "",
    title: "Nirmaan Gateway",
    shortLabel: "Gateway",
    category: "product",
    categoryLabel: "OUR PRODUCT",
    subtitle: "Intelligent Business Communication",
    tags: "Business Messaging · API Integration",
    cta: "Explore Product →",
    icon: MessageSquare,
    x: 50,
    y: 17,
    zDepth: 20,
    svgEnd: [500, 185],
    svgPath: "M 500 350 L 500 185",
    href: "products",
  },
  // 3. RaktMap (Top-Right)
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
    x: 74,
    y: 27,
    zDepth: 18,
    svgEnd: [650, 250],
    svgPath: "M 500 350 L 650 250",
    href: "raktmap",
  },
  // 4. Custom Digital Solutions (Right-Center)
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
    x: 83.5,
    y: 50,
    zDepth: 18,
    svgEnd: [720, 350],
    svgPath: "M 500 350 L 720 350",
    href: "services",
  },
  // 5. WhatsApp Automation (Bottom-Right)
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
    x: 74,
    y: 73,
    zDepth: 16,
    svgEnd: [650, 450],
    svgPath: "M 500 350 L 650 450",
    href: "services",
  },
  // 6. Digital Marketing (Bottom-Center)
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
    zDepth: 18,
    svgEnd: [500, 515],
    svgPath: "M 500 350 L 500 515",
    href: "services",
  },
  // 7. App Development (Bottom-Left)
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
    x: 23,
    y: 70,
    zDepth: 18,
    svgEnd: [330, 440],
    svgPath: "M 500 350 L 330 440",
    href: "services",
  },
];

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

  // Option 3: Calculate dynamic scale for exact 1000x700 desktop tree on mobile screens
  useEffect(() => {
    const updateScale = () => {
      if (mobileContainerRef.current) {
        const w = mobileContainerRef.current.clientWidth;
        // 1000px is the reference width of the desktop tree stage
        const s = Math.min(0.72, Math.max(0.32, (w - 12) / 1000));
        setMobileScale(s);
      }
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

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

    const rotX = gsap.quickTo(stage, "rotateX", { duration: 0.5, ease: "power2.out" });
    const rotY = gsap.quickTo(stage, "rotateY", { duration: 0.5, ease: "power2.out" });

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
          start: "top top",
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
      className="relative bg-[#071B2F] text-white py-24 md:py-16 overflow-hidden min-h-screen flex flex-col justify-between"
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
        {/* MOBILE OPTION 3: EXACT DESKTOP TREE SCALED VIEWPORT (<lg)      */}
        {/* ============================================================== */}
        <div className="lg:hidden mt-6 relative mx-auto w-full max-w-lg">
          {/* Auto-scaling Viewport Container */}
          <div
            ref={mobileContainerRef}
            className="relative w-full rounded-3xl border border-white/10 bg-[#0B2A4A]/40 p-2 shadow-2xl backdrop-blur-xl overflow-hidden flex flex-col items-center"
          >
            {/* Scaled 1000x700 Tree Stage - Identical Tree Architecture to Laptop */}
            <div
              style={{
                width: 1000,
                height: 700,
                transform: `scale(${mobileScale})`,
                transformOrigin: "top center",
                marginBottom: `-${Math.round(700 * (1 - mobileScale))}px`,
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
                        strokeWidth={isClicked ? 4 : 2}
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
                        r={isClicked ? 7 : 4}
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
                <div className="relative flex size-44 flex-col items-center justify-center rounded-full border-2 border-[#FB923C]/50 bg-[#071B2F] p-4 text-center shadow-2xl transition-all duration-300 hover:scale-105 hover:border-[#F7941D]">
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

              {/* 8 Capability Cards (Balanced Tree Layout - No Overlaps) */}
              {CAPABILITY_NODES.map((node) => {
                const Icon = node.icon;
                const isClicked = activeNodeId === node.id;

                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node.id)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: `translate(-50%, -50%) translateZ(${node.zDepth}px) scale(${isClicked ? 1.06 : 1})`,
                    }}
                    className={`tree-mobile-node-card group absolute z-10 w-[232px] h-[134px] flex flex-col justify-between rounded-2xl border p-3 shadow-xl backdrop-blur-md transition-all duration-300 will-change-transform cursor-pointer touch-manipulation ${
                      isClicked
                        ? "border-[#F7941D] bg-[#071B2F] shadow-[0_0_35px_rgba(247,148,29,0.6)] ring-2 ring-[#F7941D]"
                        : "border-[#FB923C]/35 bg-[#0B2A4A]/90 hover:border-[#FB923C]/70"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div
                        className={`flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isClicked
                            ? "bg-[#F7941D] text-white shadow-[0_0_12px_rgba(247,148,29,0.7)]"
                            : "bg-[#FB923C]/15 text-[#FB923C]"
                        }`}
                      >
                        <Icon className="size-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`font-mono text-[9px] uppercase tracking-wider font-bold transition-colors ${
                              isClicked ? "text-[#F7941D]" : "text-[#FB923C]"
                            }`}
                          >
                            {node.num ? `${node.num} · ` : ""}
                            {node.categoryLabel}
                          </span>
                          <ArrowUpRight className="size-3 text-white/50" />
                        </div>

                        <div className="h-[32px] flex items-center mt-0.5">
                          <h4
                            className={`font-display text-[12.5px] font-bold text-white transition-colors leading-tight line-clamp-2 ${
                              isClicked ? "text-[#F7941D]" : ""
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
                      <span
                        className={`font-semibold inline-flex items-center gap-1 ${
                          isClicked ? "text-[#F7941D] underline" : "text-[#FB923C]"
                        }`}
                      >
                        <span>{node.cta}</span>
                      </span>
                    </div>
                  </div>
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
                        {activeNode.num ? `${activeNode.num} · ` : ""}{activeNode.categoryLabel}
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
