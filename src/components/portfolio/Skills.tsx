import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const groups: { title: string; items: string[] }[] = [
  { title: "Programming", items: ["Python", "Java", "JavaScript", "SQL", "HTML5", "CSS3"] },
  { title: "Frontend", items: ["React.js", "Tailwind CSS", "Bootstrap"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "FastAPI"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "AWS DynamoDB"] },
  { title: "Cloud & DevOps", items: ["AWS EC2", "AWS S3", "AWS IAM", "AWS VPC", "Docker", "GitHub Actions", "Nginx", "Shell / Bash", "Linux Admin", "SSH"] },
  { title: "Networking", items: ["TCP/IP", "DNS", "HTTP / HTTPS", "SSH", "Port Management"] },
  { title: "Data Analytics", items: ["Pandas", "NumPy", "Power BI", "Excel", "Matplotlib", "Data Viz"] },
  { title: "Tools", items: ["Git", "GitHub", "Firebase", "Ubuntu", "Windows"] },
];

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.8,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".skills-grid", start: "top 90%", once: true },
        },
      );
      ScrollTrigger.refresh();
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={ref} className="relative py-32">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-ember">02 — Toolkit</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
            The instruments I <em className="text-gradient-ember not-italic">build with.</em>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A working set covering full-stack web, cloud, DevOps fundamentals and analytics — chosen because each one earned its place on real projects.
          </p>
        </div>

        <div className="skills-grid grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <div key={g.title} className="skill-card group glass relative overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ember/40">
              <div className="absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-ember/0 to-monitor/0 opacity-0 transition-opacity duration-500 group-hover:from-ember/20 group-hover:to-monitor/20 group-hover:opacity-100" />
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg">{g.title}</h3>
                <span className="text-xs text-muted-foreground">{g.items.length}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-foreground/85">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
