import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, ExternalLink, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  title: string;
  blurb: string;
  stack: string[];
  highlights: string[];
  github?: string;
  demo?: string;
  comingSoon?: boolean;
  mock: "analytics" | "graph" | "guard" | "cloud";
};

const projects: Project[] = [
  {
  title: "ESG Analyst Platform",
  blurb: "Lightweight ESG data ingestion, normalization, anomaly detection and review workflow platform built for the Breathe ESG Engineering Assignment.",
  stack: ["React", "Vite", "Tailwind CSS", "Django", "Django REST Framework", "SQLite"],
  highlights: ["Multi-source ingestion", "Anomaly detection", "Review & audit workflow"],
  github: "https://github.com/gctrupti/ESG_analyst",
  mock: "analytics",
},
  {
    title: "Smurf-Proof",
    blurb: "React dashboard that detects suspicious blockchain transactions and visualises flows with D3.js graph analytics for AML monitoring.",
    stack: ["React", "D3.js", "REST APIs"],
    highlights: ["AML detection", "Graph analytics", "High-risk flagging"],
    github: "https://github.com/gctrupti/Yhe-kala-dhan-muje-de-de-thakur-",
    mock: "graph",
  },
  {
    title: "LLM Safety Gateway",
    blurb: "Classifies LLM prompts as Allowed, Risky or Blocked using rule-based moderation with a live dashboard for logs, decisions and latency.",
    stack: ["React", "FastAPI", "Tailwind CSS", "OpenAI API"],
    highlights: ["Prompt classification", "Rule-based moderation", "Live monitoring"],
    github: "https://github.com/gctrupti/llm-safety-gateway",
    mock: "guard",
  },
  {
    title: "DevOps & Cloud Project",
    blurb: "An end-to-end DevOps pipeline on AWS — containerised services, automated deploys and observability. Currently under construction.",
    stack: ["AWS", "Docker", "GitHub Actions", "Linux", "Nginx", "CI/CD"],
    highlights: ["Pipeline automation", "Containerisation", "Cloud-native infra"],
    comingSoon: true,
    mock: "cloud",
  },
];

function Mock({ kind }: { kind: Project["mock"] }) {
  if (kind === "analytics")
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full">
        <defs>
          <linearGradient id="a1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff9a4a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ff9a4a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="#0f0d0b" />
        <g opacity="0.4" stroke="#ffffff22">
          {[0,1,2,3,4].map(i => <line key={i} x1="20" x2="380" y1={40+i*36} y2={40+i*36} />)}
        </g>
        <path d="M20,170 C80,120 120,150 160,100 S260,40 300,80 380,60 380,60" stroke="#ff9a4a" strokeWidth="2.5" fill="none" />
        <path d="M20,170 C80,120 120,150 160,100 S260,40 300,80 380,60 380,60 L380,200 L20,200 Z" fill="url(#a1)" />
        <g fill="#6ea8ff">
          {[60,120,200,260,320].map((x,i) => <circle key={i} cx={x} cy={130-i*8} r="3" />)}
        </g>
        <rect x="20" y="16" width="80" height="10" rx="3" fill="#ffffff22" />
        <rect x="20" y="32" width="40" height="6" rx="2" fill="#ffffff14" />
      </svg>
    );
  if (kind === "graph")
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full">
        <rect width="400" height="220" fill="#0d0f12" />
        {Array.from({ length: 14 }).map((_, i) => {
          const x1 = 60 + (i*23) % 320;
          const y1 = 40 + (i*47) % 140;
          const x2 = 80 + (i*53) % 300;
          const y2 = 50 + (i*31) % 130;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6ea8ff44" />;
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const cx = 50 + (i*61) % 320;
          const cy = 40 + (i*43) % 150;
          const risk = i % 5 === 0;
          return <circle key={i} cx={cx} cy={cy} r={risk ? 7 : 4} fill={risk ? "#ff6a4a" : "#6ea8ff"} opacity="0.9" />;
        })}
        <rect x="20" y="16" width="100" height="10" rx="3" fill="#ffffff22" />
      </svg>
    );
  if (kind === "guard")
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full">
        <rect width="400" height="220" fill="#0e0c0a" />
        {["Allowed","Risky","Blocked"].map((l, i) => (
          <g key={l} transform={`translate(${20 + i*128}, 40)`}>
            <rect width="116" height="140" rx="10" fill="#ffffff08" stroke="#ffffff14" />
            <rect x="12" y="12" width="60" height="8" rx="2" fill={i===0?"#7be58a":i===1?"#ffb547":"#ff5a4a"} />
            <rect x="12" y="30" width="92" height="6" rx="2" fill="#ffffff18" />
            <rect x="12" y="42" width="70" height="6" rx="2" fill="#ffffff10" />
            <rect x="12" y="58" width="92" height="60" rx="6" fill="#ffffff06" />
            <text x="58" y="98" textAnchor="middle" fontSize="22" fill={i===0?"#7be58a":i===1?"#ffb547":"#ff5a4a"} fontFamily="monospace">{[82,11,7][i]}%</text>
          </g>
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full">
      <defs>
        <radialGradient id="c1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff9a4a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ff9a4a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill="#0c0c10" />
      <circle cx="200" cy="110" r="100" fill="url(#c1)" />
      {[
        { x: 80, y: 60, t: "EC2" },
        { x: 320, y: 60, t: "S3" },
        { x: 80, y: 170, t: "VPC" },
        { x: 320, y: 170, t: "IAM" },
        { x: 200, y: 110, t: "CI/CD" },
      ].map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r="22" fill="#ffffff0a" stroke="#ff9a4a55" />
          <text x={n.x} y={n.y+4} textAnchor="middle" fontSize="10" fill="#ffd7b5" fontFamily="monospace">{n.t}</text>
        </g>
      ))}
      {[[80,60],[320,60],[80,170],[320,170]].map(([x,y],i)=>(
        <line key={i} x1={x as number} y1={y as number} x2="200" y2="110" stroke="#ff9a4a44" strokeDasharray="3 4" />
      ))}
    </svg>
  );
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".proj-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".proj-grid", start: "top 90%", once: true },
        },
      );
      ScrollTrigger.refresh();
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={ref} className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-ember">03 — Work</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
              Selected <em className="text-gradient-ember not-italic">projects</em>.
            </h2>
          </div>
        </div>

        <div className="proj-grid grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="proj-card group relative overflow-hidden rounded-3xl border border-white/10 bg-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-ember/40">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Mock kind={p.mock} />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                {p.comingSoon && (
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-ember/40 bg-ember/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-ember backdrop-blur">
                    <Sparkles className="h-3 w-3" /> Currently Building
                  </div>
                )}
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-foreground/85">{s}</li>
                  ))}
                </ul>

                <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-foreground/70">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-ember" /> {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex gap-2">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium hover:bg-white/10">
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </a>
                  )}
                  <button disabled={p.comingSoon} className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-ember to-ember-glow px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40">
                    <ExternalLink className="h-3.5 w-3.5" /> {p.comingSoon ? "Soon" : "Live Demo"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
