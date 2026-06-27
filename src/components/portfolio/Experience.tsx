import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Sparkles, Users, Code2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type Role = {
  title: string;
  org: string;
  period: string;
  status?: "joining" | "current" | "past";
  bullets: string[];
  Icon: React.ComponentType<{ className?: string }>;
};

const roles: Role[] = [
  {
    title: "Web Developer Intern",
    org: "VisionAstraa Startup Academy",
    period: "Sep 2024 — Dec 2024",
    status: "past",
    Icon: Code2,
    bullets: [
      "Developed responsive web interfaces using HTML, CSS and JavaScript",
      "Collaborated using Git for version control and code integration",
      "Improved UI performance through debugging and iterative testing",
      "Worked with RESTful APIs for data integration and dynamic content",
    ],
  },
  {
    title: "Student Coordinator",
    org: "ACESS Students Forum",
    period: "Feb 2025 — Present",
    status: "current",
    Icon: Users,
    bullets: [
      "Coordinated technical events, workshops and engagement initiatives",
      "Managed communication and execution across cross-functional teams",
    ],
  },
  {
    title: "Web Developer Intern",
    org: "Shiva Sadhana Enterprises",
    period: "Mar 2026 — Apr 2026",
    status: "past",
    Icon: Briefcase,
    bullets: [
      "Built responsive web components with cross-browser compatibility",
      "Integrated frontend interfaces with backend RESTful APIs",
      "Debugged and improved application stability and performance",
      "Contributed to scalable and maintainable code development",
    ],
  },
  {
    title: "Web Developer",
    org: "Crawl Corp India",
    period: "Jul 2026 — Present",
    status: "joining",
    Icon: Sparkles,
    bullets: [
      "Develop responsive web applications (expected)",
      "Build reusable React components (expected)",
      "Integrate REST APIs (expected)",
      "Collaborate using Git & GitHub (expected)",
    ],
  },
];

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tl-item", {
        x: -40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".timeline", start: "top 78%" },
      });
      gsap.from(".tl-line", {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: { trigger: ".timeline", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={ref} className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-ember">04 — Journey</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
            Experience, <em className="text-gradient-ember not-italic">in chapters</em>.
          </h2>
        </div>

        <div className="timeline relative pl-10 md:pl-16">
          <div className="tl-line absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-ember via-monitor/50 to-transparent md:left-5" />
          {roles.map((r) => (
            <div key={r.title + r.org} className="tl-item relative mb-12 last:mb-0">
              <div className="absolute -left-[26px] top-1 md:-left-[42px]">
                <div className="relative flex h-7 w-7 items-center justify-center rounded-full border border-ember/40 bg-background">
                  <r.Icon className="h-3.5 w-3.5 text-ember" />
                  {r.status === "current" || r.status === "joining" ? (
                    <span className="absolute inset-0 animate-pulse-ring rounded-full border border-ember" />
                  ) : null}
                </div>
              </div>
              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl">{r.title}</h3>
                    <p className="text-sm text-ember">{r.org}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {r.status === "joining" && (
                      <span className="rounded-full border border-ember/40 bg-ember/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ember">Joining Soon</span>
                    )}
                    {r.status === "current" && (
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-300">Current</span>
                    )}
                    <span className="text-xs text-muted-foreground">{r.period}</span>
                  </div>
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
