import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Innovation } from "@/components/portfolio/Innovation";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "G C Trupti — Full Stack Developer · DevOps · Data Analytics" },
      { name: "description", content: "Cinematic portfolio of G C Trupti — building scalable web apps, cloud-powered solutions and data-driven digital experiences." },
      { property: "og:title", content: "G C Trupti — Full Stack Developer" },
      { property: "og:description", content: "Scalable web apps. Cloud. Data-driven experiences." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.2_0.04_50),oklch(0.1_0.015_50)_60%)]" />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Innovation />
      <Education />
      <Contact />
    </main>
  );
}
