import { createFileRoute } from "@tanstack/react-router";
import {
  Navbar,
  ScrollProgress,
  useSmoothScroll,
  useThemeTransition,
} from "@/components/site/Shell";
import { Preloader } from "@/components/site/Preloader";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Gateway } from "@/components/site/Gateway";
import { Showcase } from "@/components/site/Showcase";
import { Pricing } from "@/components/site/Pricing";
import { Steps } from "@/components/site/Steps";
import { About } from "@/components/site/About";
import { Team } from "@/components/site/Team";
import { Contact, FinalCTA, Footer } from "@/components/site/Closing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nirmaan Innovations — Where Ideas Find Their Digital Form" },
      {
        name: "description",
        content:
          "We turn ambitious ideas into meaningful digital experiences, intelligent products and powerful technology solutions. From the first spark of an idea to its real-world impact, we build what moves businesses forward.",
      },
      {
        property: "og:title",
        content: "Nirmaan Innovations — Where Ideas Find Their Digital Form",
      },
      {
        property: "og:description",
        content:
          "We turn ambitious ideas into meaningful digital experiences, intelligent products and powerful technology solutions. From the first spark of an idea to its real-world impact, we build what moves businesses forward.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/nirmaan-logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/nirmaan-logo.png" },
    ],
  }),
  component: Index,
});

// Main landing page route
function Index() {
  useSmoothScroll();
  useThemeTransition();
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gateway />
        <Showcase />
        <Pricing />
        <Steps />
        <About />
        <Team />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
