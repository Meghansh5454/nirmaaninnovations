import { useRef, useState } from "react";
import { useGsap, maskReveal, EASE } from "@/lib/motion";
import { Eyebrow, Split } from "./Split";
import { Search, Compass, Palette, Code2, Rocket, CheckCircle2 } from "lucide-react";

interface StepItem {
  num: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: typeof Search;
}

const PROCESS_STAGES: StepItem[] = [
  {
    num: "01",
    title: "Discover",
    tagline: "Understanding the Business Before Building the Solution",
    description:
      "We begin by understanding your business, identifying challenges and exploring the requirements that will shape the right digital solution.",
    deliverables: [
      "Business Requirement Analysis",
      "User & Workflow Understanding",
      "Technical Feasibility Assessment",
    ],
    icon: Search,
  },
  {
    num: "02",
    title: "Strategize",
    tagline: "Planning the Foundation for What's Next",
    description:
      "We turn requirements into a clear execution plan, defining the right technologies, system architecture and development roadmap for your project.",
    deliverables: [
      "Technical Architecture Planning",
      "Technology & Platform Selection",
      "Project Roadmap & Scope Definition",
    ],
    icon: Compass,
  },
  {
    num: "03",
    title: "Design",
    tagline: "Creating Experiences That Make Technology Feel Simple",
    description:
      "We design intuitive, engaging and responsive interfaces that bring functionality and visual identity together across every digital touchpoint.",
    deliverables: [
      "UI/UX Design & Prototyping",
      "Responsive Interface Design",
      "Interactive Experience Planning",
    ],
    icon: Palette,
  },
  {
    num: "04",
    title: "Develop",
    tagline: "Turning Ideas Into Functional Digital Solutions",
    description:
      "Our development process transforms approved designs and technical plans into reliable digital products, integrating the functionality your business needs.",
    deliverables: [
      "Website & Software Development",
      "Backend Systems & API Integration",
      "Testing & Quality Assurance",
    ],
    icon: Code2,
  },
  {
    num: "05",
    title: "Deploy & Evolve",
    tagline: "Launching Today. Improving for Tomorrow.",
    description:
      "We take your solution live, monitor its performance and provide ongoing improvements and technical support as your business grows.",
    deliverables: [
      "Production Deployment",
      "Performance Monitoring",
      "Maintenance & Continuous Improvements",
    ],
    icon: Rocket,
  },
];

export function Steps() {
  const ref = useRef<HTMLElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const travelingDotRef = useRef<HTMLDivElement>(null);

  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const mobileDotRef = useRef<HTMLDivElement>(null);

  const [activeStage, setActiveStage] = useState(0);

  useGsap(ref, (g, reduced) => {
    if (reduced) return;

    maskReveal(g, ".st-head .mw", ".st-head");

    const mm = g.matchMedia();

    // Desktop Center Vertical Timeline Animations
    mm.add("(min-width: 1024px)", () => {
      const track = timelineTrackRef.current;
      const line = lineRef.current;
      const dot = travelingDotRef.current;
      if (!track || !line || !dot) return;

      const getDist = () => {
        return track.offsetHeight - 80;
      };

      // Synchronized scrub: the line grows and the point moves down smoothly
      const tl = g.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 65%",
          end: "bottom 75%",
          scrub: 0.5,
          onUpdate: (self) => {
            const stepIndex = Math.min(
              PROCESS_STAGES.length - 1,
              Math.floor(self.progress * PROCESS_STAGES.length),
            );
            setActiveStage(stepIndex);
          },
        },
      });

      tl.fromTo(line, { height: 0 }, { height: getDist, ease: "none" }, 0).fromTo(
        dot,
        { y: 0 },
        { y: getDist, ease: "none" },
        0,
      );

      // Card reveals from alternating left/right sides
      g.utils.toArray<HTMLElement>(".stage-card-left").forEach((el) => {
        g.from(el, {
          x: -35,
          opacity: 0,
          duration: 0.8,
          ease: EASE.cinematic,
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
          },
        });
      });

      g.utils.toArray<HTMLElement>(".stage-card-right").forEach((el) => {
        g.from(el, {
          x: 35,
          opacity: 0,
          duration: 0.8,
          ease: EASE.cinematic,
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
          },
        });
      });
    });

    // Mobile Left-Rail Timeline Animations
    mm.add("(max-width: 1023px)", () => {
      const mTrack = mobileTrackRef.current;
      const mLine = mobileLineRef.current;
      const mDot = mobileDotRef.current;
      if (!mTrack || !mLine || !mDot) return;

      const getMDist = () => mTrack.offsetHeight - 50;

      const mtl = g.timeline({
        scrollTrigger: {
          trigger: mTrack,
          start: "top 70%",
          end: "bottom 80%",
          scrub: 0.5,
          onUpdate: (self) => {
            const stepIndex = Math.min(
              PROCESS_STAGES.length - 1,
              Math.floor(self.progress * PROCESS_STAGES.length),
            );
            setActiveStage(stepIndex);
          },
        },
      });

      mtl
        .fromTo(mLine, { height: 0 }, { height: getMDist, ease: "none" }, 0)
        .fromTo(mDot, { y: 0 }, { y: getMDist, ease: "none" }, 0);

      g.utils.toArray<HTMLElement>(".stage-card-mobile").forEach((el) => {
        g.from(el, {
          x: -25,
          opacity: 0,
          duration: 0.7,
          ease: EASE.primary,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        });
      });
    });
  });

  return (
    <section
      id="steps"
      ref={ref}
      data-theme="cream"
      className="relative bg-[#F8F5EF] pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center -mb-2">
            <Eyebrow>Our Approach</Eyebrow>
          </div>
          <h2 className="st-head text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-[#071B2F] leading-[1.1] mt-1">
            <Split text="How We Turn Vision Into Reality." />
          </h2>
          <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Every great digital solution starts with understanding the problem. Our five-stage
            approach brings strategy, creativity and engineering together to transform business
            requirements into practical, scalable digital solutions.
          </p>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP VERTICAL CENTER TIMELINE (min-width: 1024px)           */}
        {/* ============================================================== */}
        <div
          ref={timelineTrackRef}
          className="hidden lg:block relative mt-8 md:mt-12 max-w-5xl mx-auto"
        >
          {/* Background Guide Line */}
          <div className="absolute left-1/2 top-8 bottom-8 -translate-x-1/2 w-[2px] bg-border/80 pointer-events-none" />

          {/* Scrubbed Orange Progress Line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-8 -translate-x-1/2 w-[2.5px] bg-[#F7941D] shadow-[0_0_10px_rgba(247,148,29,0.9)] pointer-events-none will-change-[height]"
            style={{ height: 0 }}
          />

          {/* The Traveling Point on the Vertical Line */}
          <div
            ref={travelingDotRef}
            className="timeline-tracker-dot absolute left-1/2 top-8 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none will-change-transform flex items-center justify-center size-7 rounded-full border-[3.5px] border-[#F7941D] bg-[#071B2F] shadow-[0_0_18px_rgba(247,148,29,0.95),0_0_35px_rgba(247,148,29,0.4)]"
          >
            <span className="size-2 rounded-full bg-[#F7941D]" />
          </div>

          <div className="space-y-5 lg:space-y-6">
            {PROCESS_STAGES.map((s, idx) => {
              const isEven = idx % 2 === 1; // 01 Left, 02 Right, 03 Left, 04 Right, 05 Left
              const isCurrent = idx === activeStage;
              const isPassed = idx <= activeStage;
              const Icon = s.icon;

              return (
                <div key={s.num} className="relative grid grid-cols-12 items-center">
                  {/* Left Column Area (Cols 1-5) */}
                  <div className="col-span-5">
                    {!isEven && (
                      <div
                        onClick={() => setActiveStage(idx)}
                        className={`stage-card-left rounded-2xl border bg-white p-5 lg:p-6 shadow-lg transition-all duration-500 cursor-pointer ${
                          isCurrent
                            ? "border-[#F7941D] shadow-[0_15px_35px_rgba(247,148,29,0.2)] scale-[1.01] ring-2 ring-[#F7941D]/40"
                            : "border-[#071B2F]/10 shadow-sm hover:border-[#F7941D]/50 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center justify-between border-b border-border/70 pb-3">
                          <span className="font-display text-3xl lg:text-4xl font-extrabold text-[#F7941D]">
                            {s.num}
                          </span>
                          <div
                            className={`grid size-9 place-items-center rounded-xl transition-colors ${
                              isCurrent
                                ? "bg-[#F7941D] text-white shadow-[0_0_15px_rgba(247,148,29,0.5)]"
                                : "bg-[#071B2F] text-[#F7941D]"
                            }`}
                          >
                            <Icon className="size-4" />
                          </div>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-[#071B2F]">
                          {s.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-[#EE851A]">
                          {s.tagline}
                        </p>
                        <p className="mt-2 text-xs md:text-sm leading-relaxed text-[#071B2F]/80">
                          {s.description}
                        </p>

                        <div className="mt-4 border-t border-border/70 pt-3 space-y-1.5">
                          {s.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2 text-[11px] md:text-xs text-[#071B2F] font-medium"
                            >
                              <CheckCircle2 className="size-3.5 text-[#F7941D] shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Center Column Area: Guide Node (Cols 6-7) */}
                  <div className="col-span-2 flex justify-center z-10 pointer-events-none">
                    <div
                      className={`size-3.5 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                        isPassed
                          ? "border-[#F7941D] bg-[#F7941D]/30 scale-125"
                          : "border-border/60 bg-white"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${isPassed ? "bg-[#F7941D]" : "bg-transparent"}`}
                      />
                    </div>
                  </div>

                  {/* Right Column Area (Cols 8-12) */}
                  <div className="col-span-5">
                    {isEven && (
                      <div
                        onClick={() => setActiveStage(idx)}
                        className={`stage-card-right rounded-2xl border bg-white p-5 lg:p-6 shadow-lg transition-all duration-500 cursor-pointer ${
                          isCurrent
                            ? "border-[#F7941D] shadow-[0_15px_35px_rgba(247,148,29,0.2)] scale-[1.01] ring-2 ring-[#F7941D]/40"
                            : "border-[#071B2F]/10 shadow-sm hover:border-[#F7941D]/50 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center justify-between border-b border-border/70 pb-3">
                          <span className="font-display text-3xl lg:text-4xl font-extrabold text-[#F7941D]">
                            {s.num}
                          </span>
                          <div
                            className={`grid size-9 place-items-center rounded-xl transition-colors ${
                              isCurrent
                                ? "bg-[#F7941D] text-white shadow-[0_0_15px_rgba(247,148,29,0.5)]"
                                : "bg-[#071B2F] text-[#F7941D]"
                            }`}
                          >
                            <Icon className="size-4" />
                          </div>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-[#071B2F]">
                          {s.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-[#EE851A]">
                          {s.tagline}
                        </p>
                        <p className="mt-2 text-xs md:text-sm leading-relaxed text-[#071B2F]/80">
                          {s.description}
                        </p>

                        <div className="mt-4 border-t border-border/70 pt-3 space-y-1.5">
                          {s.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2 text-[11px] md:text-xs text-[#071B2F] font-medium"
                            >
                              <CheckCircle2 className="size-3.5 text-[#F7941D] shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE VERTICAL TIMELINE (<lg)                                 */}
        {/* ============================================================== */}
        <div
          ref={mobileTrackRef}
          className="lg:hidden relative mt-8 pl-5 sm:pl-7 ml-2 sm:ml-4 space-y-3.5 sm:space-y-4"
        >
          {/* Mobile Left Rail Background */}
          <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-border/80 pointer-events-none" />

          {/* Mobile Orange Progress Fill */}
          <div
            ref={mobileLineRef}
            className="absolute left-0 top-3 w-[2.5px] bg-[#F7941D] shadow-[0_0_8px_rgba(247,148,29,0.8)] pointer-events-none will-change-[height]"
            style={{ height: 0 }}
          />

          {/* Mobile Traveling Point */}
          <div
            ref={mobileDotRef}
            className="absolute left-0 top-3 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none will-change-transform flex items-center justify-center size-5 rounded-full border-2 border-[#F7941D] bg-[#071B2F] shadow-[0_0_12px_rgba(247,148,29,0.9)]"
          >
            <span className="size-1.5 rounded-full bg-[#F7941D]" />
          </div>

          {PROCESS_STAGES.map((s, idx) => {
            const isCurrent = idx === activeStage;
            const isPassed = idx <= activeStage;
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                onClick={() => setActiveStage(idx)}
                className={`stage-card-mobile relative rounded-2xl border bg-white p-4 sm:p-5 shadow-md transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "border-[#F7941D] shadow-xl ring-2 ring-[#F7941D]/40 scale-[1.01]"
                    : "border-[#071B2F]/10 hover:border-[#F7941D]/50"
                }`}
              >
                {/* Guide Node on Left Rail */}
                <span
                  className={`absolute -left-[1.95rem] top-6 size-2.5 rounded-full border-2 transition-all duration-300 ${
                    isPassed ? "border-[#F7941D] bg-[#F7941D]" : "border-border bg-white"
                  }`}
                />

                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <span className="font-display text-3xl font-extrabold text-[#F7941D]">
                    {s.num}
                  </span>
                  <div
                    className={`grid size-8 place-items-center rounded-lg transition-colors ${
                      isCurrent
                        ? "bg-[#F7941D] text-white shadow-[0_0_12px_rgba(247,148,29,0.5)]"
                        : "bg-[#071B2F] text-[#F7941D]"
                    }`}
                  >
                    <Icon className="size-4" />
                  </div>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#071B2F]">{s.title}</h3>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#EE851A]">
                  {s.tagline}
                </p>
                <p className="mt-2 text-xs text-[#071B2F]/80 leading-relaxed">{s.description}</p>

                <div className="mt-4 space-y-2 border-t border-border/60 pt-3">
                  {s.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-1.5 text-[11px] text-[#071B2F] font-medium"
                    >
                      <CheckCircle2 className="size-3 text-[#F7941D] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
