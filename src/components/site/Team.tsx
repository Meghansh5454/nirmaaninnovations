import { useRef } from "react";
import { useGsap, EASE, useMagnetic } from "@/lib/motion";
import meghanshImg from "@/assets/team/team-meghansh.jpg";
import hastiImg from "@/assets/team/team-hasti.jpg";
import ektaImg from "@/assets/team/team-ekta.jpg";

interface TeamMember {
  name: string;
  badge: "FOUNDER" | "CO-FOUNDER";
  subtitle: string;
  image: string;
}

const MEGHANSH: TeamMember = {
  name: "Meghansh Thakker",
  badge: "FOUNDER",
  subtitle: "Product Vision & Strategy",
  image: meghanshImg,
};

const HASTI: TeamMember = {
  name: "Hasti Kalariya",
  badge: "CO-FOUNDER",
  subtitle: "Lead Systems Architect",
  image: hastiImg,
};

const EKTA: TeamMember = {
  name: "Ekta Dodiya",
  badge: "CO-FOUNDER",
  subtitle: "Operations & Delivery",
  image: ektaImg,
};

export function Team() {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref);

  useGsap(ref, (g, reduced) => {
    if (reduced) return;

    // Reveal left content on scroll
    g.from(".tm-content", {
      y: 35,
      opacity: 0,
      duration: 0.9,
      ease: EASE.cinematic,
      scrollTrigger: { trigger: ref.current, start: "top 80%" },
    });

    // Staggered reveal for team avatars
    g.from(".tm-avatar-card", {
      scale: 0.88,
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 0.85,
      ease: EASE.cinematic,
      scrollTrigger: { trigger: ".tm-avatars-cluster", start: "top 80%" },
    });
  });

  return (
    <section
      id="team"
      ref={ref}
      data-theme="cream"
      className="relative bg-[#FAF8F5] py-20 md:py-32 overflow-hidden border-t border-border/40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading, Vision, Mission & What We Build */}
          <div className="tm-content lg:col-span-6 xl:col-span-6 space-y-6">
            {/* Kicker */}
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-6 bg-[#EE851A]" aria-hidden="true" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#071B2F]/65 uppercase">
                Leadership & Culture
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[#071B2F] leading-[1.08]">
              Meet the Team
            </h2>

            {/* Lead Narrative with Highlighted Phrases */}
            <p className="text-base sm:text-lg leading-relaxed text-[#475569] max-w-xl font-sans">
              We combine design, development, automation and modern technologies to turn ideas into
              scalable <span className="font-semibold text-[#EE851A]">digital products.</span> Our
              multidisciplinary team shapes{" "}
              <span className="font-semibold text-[#EE851A]">practical technology</span> around real
              businesses and real-world challenges.
            </p>

            {/* Mission & Commitment 2-column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              <div>
                <h3 className="font-display font-bold text-[#071B2F] text-base sm:text-lg">
                  Our Mission
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  To bridge the gap between ambitious ideas and real-world execution through
                  purposeful, high-impact digital systems.
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#071B2F] text-base sm:text-lg">
                  Our Commitment
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Transparent communication, uncompromised craftsmanship, and enduring technology
                  engineered to scale with your business.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Inverted Triangular Avatar Cluster */}
          <div className="tm-avatars-cluster lg:col-span-6 xl:col-span-6 flex flex-col items-center justify-center">
            {/* Top Row: Meghansh Thakker & Hasti Kalariya */}
            <div className="flex justify-center items-start gap-4 sm:gap-8 md:gap-14 w-full">
              {/* Meghansh Thakker */}
              <div className="tm-avatar-card group flex flex-col items-center text-center">
                <div className="relative size-24 sm:size-36 md:size-40 rounded-full border-4 sm:border-[5px] border-[#EE851A] overflow-hidden shadow-md transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={MEGHANSH.image}
                    alt={MEGHANSH.name}
                    className="size-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h4 className="mt-3.5 font-display text-base sm:text-lg font-bold text-[#071B2F]">
                  {MEGHANSH.name}
                </h4>
                <p className="font-mono text-[11px] sm:text-xs font-bold tracking-wider text-[#EE851A] uppercase mt-1">
                  {MEGHANSH.badge}
                </p>
                <p className="text-[11px] sm:text-xs text-[#64748B] mt-0.5">{MEGHANSH.subtitle}</p>
              </div>

              {/* Hasti Kalariya */}
              <div className="tm-avatar-card group flex flex-col items-center text-center">
                <div className="relative size-24 sm:size-36 md:size-40 rounded-full border-4 sm:border-[5px] border-[#EE851A] overflow-hidden shadow-md transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={HASTI.image}
                    alt={HASTI.name}
                    className="size-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h4 className="mt-3.5 font-display text-base sm:text-lg font-bold text-[#071B2F]">
                  {HASTI.name}
                </h4>
                <p className="font-mono text-[11px] sm:text-xs font-bold tracking-wider text-[#EE851A] uppercase mt-1">
                  {HASTI.badge}
                </p>
                <p className="text-[11px] sm:text-xs text-[#64748B] mt-0.5">{HASTI.subtitle}</p>
              </div>
            </div>

            {/* Bottom Row: Ekta Dodiya (Centered underneath) */}
            <div className="mt-8 sm:mt-10 flex justify-center w-full">
              <div className="tm-avatar-card group flex flex-col items-center text-center">
                <div className="relative size-24 sm:size-36 md:size-40 rounded-full border-4 sm:border-[5px] border-[#EE851A] overflow-hidden shadow-md transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={EKTA.image}
                    alt={EKTA.name}
                    className="size-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h4 className="mt-3.5 font-display text-base sm:text-lg font-bold text-[#071B2F]">
                  {EKTA.name}
                </h4>
                <p className="font-mono text-[11px] sm:text-xs font-bold tracking-wider text-[#EE851A] uppercase mt-1">
                  {EKTA.badge}
                </p>
                <p className="text-[11px] sm:text-xs text-[#64748B] mt-0.5">{EKTA.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
