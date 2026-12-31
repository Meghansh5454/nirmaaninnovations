import { useRef } from "react";
import { useGsap, maskReveal } from "@/lib/motion";
import { Split, Eyebrow } from "./Split";
import aboutImg from "@/assets/team/about-team.jpg";

const STATEMENT =
  "Nirmaan Innovations is a technology company focused on building intelligent digital products, scalable software systems and practical solutions that solve real-world business challenges.";

export function About() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, (g, reduced) => {
    if (reduced) return;
    maskReveal(g, ".ab-head .mw", ".ab-head");
    g.fromTo(
      ".ab-word",
      { opacity: 0.15 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: ".ab-statement", start: "top 80%", end: "bottom 45%", scrub: 1 },
      },
    );
    g.fromTo(
      ".ab-media",
      { clipPath: "inset(20% 10% 20% 10% round 32px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        ease: "none",
        scrollTrigger: { trigger: ".ab-media", start: "top 90%", end: "center 60%", scrub: 1 },
      },
    );
    g.fromTo(
      ".ab-inner",
      { yPercent: -4, scale: 1.05 },
      {
        yPercent: 4,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".ab-media",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    g.utils.toArray<HTMLElement>(".ab-block").forEach((el) =>
      g.from(el, {
        y: 60,
        opacity: 0,
        duration: 1,
        scrollTrigger: { trigger: el, start: "top 85%" },
      }),
    );
  });

  return (
    <section
      id="about"
      ref={ref}
      data-theme="cream"
      className="relative bg-[#F8F5EF] py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Eyebrow>About Nirmaan</Eyebrow>
        <h2 className="ab-head max-w-5xl text-[clamp(2.4rem,7vw,6.5rem)] font-semibold leading-[0.95]">
          <Split text="We Build Technology That Matters." />
        </h2>
        <p className="ab-statement mt-14 max-w-4xl font-display text-2xl leading-snug md:text-4xl">
          {STATEMENT.split(" ").map((w, i) => (
            <span
              key={i}
              className={`ab-word ${["technology", "systems", "challenges."].includes(w) ? "text-primary" : ""}`}
            >
              {w}{" "}
            </span>
          ))}
        </p>

        {/* About Section Media Showcase with uploaded team photo */}
        <div className="ab-media relative mt-20 overflow-hidden rounded-3xl border border-border/80 bg-ink shadow-2xl">
          <div className="ab-inner relative grid grid-cols-1 items-center gap-8 p-6 md:grid-cols-12 md:p-10 lg:p-14">
            <div className="space-y-4 md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3.5 py-1 text-xs font-semibold text-primary">
                <span className="size-2 rounded-full bg-primary animate-pulse" />
                Collaborative Innovation
              </div>
              <h3 className="font-display text-2xl font-bold leading-tight text-white md:text-4xl">
                Building Solutions. <br className="hidden md:block" />
                Creating Impact.
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-ink-muted md:text-base">
                From discovery and architecture to deployment, our team works closely together to
                craft digital products that deliver real value to users and enterprises.
              </p>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2 font-mono text-xs text-ink-muted max-w-xl">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 sm:px-4 sm:py-3 text-center sm:text-left">
                  <span className="block font-display text-lg sm:text-xl font-bold text-white">
                    01
                  </span>
                  <span className="block leading-snug mt-0.5">Research & Strategy</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 sm:px-4 sm:py-3 text-center sm:text-left">
                  <span className="block font-display text-lg sm:text-xl font-bold text-primary">
                    02
                  </span>
                  <span className="block leading-snug mt-0.5">Agile Execution</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 sm:px-4 sm:py-3 text-center sm:text-left">
                  <span className="block font-display text-lg sm:text-xl font-bold text-emerald-400">
                    03
                  </span>
                  <span className="block leading-snug mt-0.5">Real Impact</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center md:col-span-5">
              <div className="group relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-primary/30 shadow-2xl transition-transform duration-500 hover:scale-[1.02] hover:border-primary bg-white/5">
                <img
                  src={aboutImg}
                  alt="Nirmaan Innovations Core Team - Ekta, Hasti, Meghansh"
                  width={1024}
                  height={682}
                  className="h-auto w-full rounded-xl object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent p-4">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                    Nirmaan Innovations
                  </p>
                  <p className="text-[11px] text-white/90">
                    Founding Team · Engineering, Strategy & Vision
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision & Commitment Cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {/* 1. Our Mission */}
          <div className="ab-block rounded-2xl border border-[#071B2F]/10 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-mono text-[11px] font-bold text-primary uppercase tracking-wider mb-4">
              <span className="size-1.5 rounded-full bg-primary" />
              Why Nirmaan Innovations exists
            </div>
            <h3 className="font-display text-2xl font-bold text-[#071B2F]">Our Mission</h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              We exist to bridge the gap between ambitious ideas and real-world execution —
              transforming complex challenges into purposeful digital products, robust software
              architectures, and automated systems that make a lasting difference for businesses and
              communities.
            </p>
          </div>

          {/* 2. Our Vision */}
          <div className="ab-block rounded-2xl border border-[#071B2F]/10 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#071B2F]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#071B2F] uppercase tracking-wider mb-4">
              <span className="size-1.5 rounded-full bg-[#071B2F]" />
              Where We Are Heading
            </div>
            <h3 className="font-display text-2xl font-bold text-[#071B2F]">Our Vision</h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              To be the trusted digital engineering partner for forward-thinking brands and
              visionary founders — pioneering intelligent platforms, resilient architectures, and
              practical solutions that set the benchmark for modern technology.
            </p>
          </div>

          {/* 3. Our Commitment */}
          <div className="ab-block rounded-2xl border border-[#071B2F]/10 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-4">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              What clients can expect from us
            </div>
            <h3 className="font-display text-2xl font-bold text-[#071B2F]">Our Commitment</h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              Clear communication, uncompromised craftsmanship, and an enduring partnership. We
              don't just deliver code and walk away — we build with long-term reliability in mind,
              meeting deadlines with precision and supporting your systems as your business scales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
