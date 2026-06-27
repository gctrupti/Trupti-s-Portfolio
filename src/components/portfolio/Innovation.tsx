import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, Calendar, MapPin, Code2, User, X, Download, Award, Clock, FileText, Cpu } from "lucide-react";

import hackverseCert from "../../assets/certs/hackverse.jpeg";
import hackaleagueCert from "../../assets/certs/hackaleague.jpeg";
import hackfusionCert from "../../assets/certs/hackfusion.jpeg";
import protattvaCert from "../../assets/certs/protattva.jpeg";
import lovelaceCert from "../../assets/certs/lovelace.png";
import hackfestCert from "../../assets/certs/hackfest.jpg";

gsap.registerPlugin(ScrollTrigger);

type Item = {
  name: string;
  host: string;
  city?: string;
  event: string;
  date: string;
  project?: string;
  role?: string;
  stack?: string[];
  outcome: string;
  category?: string;
  certificateUrl?: string;
};

const items: Item[] = [
  {
    name: "HackVerse '25",
    host: "MIT Bengaluru",
    event: "36-Hour Hackathon",
    date: "2025",
    project: "NurseLink",
    role: "Full Stack Developer",
    outcome: "Built a healthcare platform prototype within 36 hours focusing on usability and rapid development.",
    certificateUrl: hackverseCert,
  },
  {
    name: "Hack-A-League 4.0",
    host: "Global Academy of Technology",
    city: "Bengaluru",
    event: "24-Hour National Level Hackathon",
    date: "2025",
    outcome: "Collaborated with a team to solve real-world software engineering challenges within strict time constraints.",
    certificateUrl: hackaleagueCert,
  },
  {
    name: "Hackfusion 2025",
    host: "Maharaja Institute of Technology",
    city: "Mysore",
    event: "24-Hour Hackathon",
    date: "2025",
    project: "Real-Time Surveillance System",
    stack: ["Python", "YOLOv8", "OpenCV"],
    outcome: "Developed an AI-powered surveillance prototype using computer vision technologies.",
    certificateUrl: hackfusionCert,
  },
  {
    name: "Protattva 2025",
    host: "RV Institute of Technology and Management",
    event: "State-Level Project Exhibition",
    date: "2025",
    outcome: "Presented an innovative software project before academic evaluators and industry professionals.",
    certificateUrl: protattvaCert,
  },
  {
    name: "Lovelace '26",
    host: "MIT Bengaluru",
    event: "Hackathon",
    date: "30–31 January 2026",
    outcome: "Participated in an innovation-focused hackathon emphasizing collaboration and rapid software prototyping.",
    certificateUrl: lovelaceCert,
  },
  {
    name: "Astrava 2026",
    host: "Ambedkar Institute of Technology",
    city: "Bengaluru",
    event: "Hackathon",
    date: "6–7 March 2026",
    project: "Smurf-Proof",
    category: "Blockchain Security",
    role: "Full Stack Developer",
    outcome: "Developed a Blockchain Anti-Money Laundering Detection Platform capable of identifying suspicious transaction patterns.",
  },
  {
    name: "Hackfest 1.0",
    host: "Jawaharlal Nehru New College of Engineering",
    city: "Shivamogga",
    event: "Hackathon",
    date: "13–14 March 2026",
    outcome: "Collaborated on innovative software solutions under competitive hackathon conditions.",
    certificateUrl: hackfestCert,
  },
];

const stats = [
  { icon: Trophy, value: 7, suffix: "+", label: "Hackathons & Competitions" },
  { icon: Award, value: 6, suffix: "", label: "Participation Certificates" },
  { icon: Cpu, value: 5, suffix: "+", label: "Working Prototypes" },
  { icon: Clock, value: 180, suffix: "+", label: "Hours of Competitive Building" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { n: 0 };
    const tween = gsap.to(obj, {
      n: value,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = Math.floor(obj.n).toString();
      },
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
    return () => {
      tween.kill();
    };
  }, [value]);
  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

function CertificateModal({ item, onClose }: { item: Item; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-card/90 backdrop-blur-2xl shadow-2xl animate-scale-in">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-ember/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-monitor/25 blur-3xl" />

        <div className="relative flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ember">
            <Award className="h-3.5 w-3.5" /> Participation Certificate
          </div>
          <button onClick={onClose} className="rounded-full border border-white/10 bg-white/5 p-2 hover:bg-white/10" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative p-6 md:p-8">
          {/* Certificate Preview */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-ember/30 bg-gradient-to-br from-[#1a120a] via-[#0f0c0a] to-[#0a0d14]">
            {item.certificateUrl ? (
              <img
                src={item.certificateUrl}
                alt={`${item.name} participation certificate`}
                className="absolute inset-0 h-full w-full object-contain"
              />
            ) : (
              <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-ember/40 bg-ember/10">
                  <Trophy className="h-5 w-5 text-ember" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-ember/80">Certificate of Participation</p>
                <h3 className="mt-3 font-display text-2xl md:text-3xl">{item.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.host}{item.city ? `, ${item.city}` : ""}</p>
                <p className="mt-1 text-xs text-foreground/60">{item.event} · {item.date}</p>
                <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-foreground/40">Certificate awaited</p>
              </div>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 text-sm md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/50">Event</div>
              <div className="mt-1 text-foreground/90">{item.name}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/50">Host</div>
              <div className="mt-1 text-foreground/90">{item.host}{item.city ? `, ${item.city}` : ""}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/50">Date</div>
              <div className="mt-1 text-foreground/90">{item.date}</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
            <button onClick={onClose} className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium hover:bg-white/10">
              Close
            </button>
            {item.certificateUrl && (
              <a
                href={item.certificateUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-ember to-ember-glow px-5 py-2.5 text-xs font-medium text-primary-foreground shadow-ember"
              >
                <Download className="h-3.5 w-3.5" /> Download
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Innovation() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Item | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".inn-stat",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".inn-stats", start: "top 88%", once: true },
        },
      );
      gsap.fromTo(
        ".inn-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".inn-timeline", start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        ".inn-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.out",
          transformOrigin: "top center",
          immediateRender: false,
          scrollTrigger: { trigger: ".inn-timeline", start: "top 85%", once: true },
        },
      );
      ScrollTrigger.refresh();
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="innovation" ref={ref} className="relative py-32">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-ember/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-monitor/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-ember">05 — Innovation Journey</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-6xl">
            Sleepless nights, <em className="text-gradient-ember not-italic">working demos</em>.
          </h2>
          <p className="mt-5 text-muted-foreground md:text-lg">
            Building innovative solutions under pressure, collaborating with talented teams, and continuously pushing my technical boundaries through hackathons, competitions, internships, and real-world software development.
          </p>
        </div>

        {/* Counters */}
        <div className="inn-stats mb-20 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="inn-stat group relative overflow-hidden rounded-2xl border border-white/10 bg-card/60 p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-ember/40">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-ember/15 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <s.icon className="h-5 w-5 text-ember" />
                <div className="mt-4 font-display text-4xl font-light md:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-foreground/60">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="inn-timeline relative">
          {/* Center line on md+, left line on mobile */}
          <div className="inn-line pointer-events-none absolute left-5 top-0 h-full w-px bg-gradient-to-b from-ember/0 via-ember/40 to-monitor/30 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-14">
            {items.map((it, i) => {
              const left = i % 2 === 0;
              return (
                <div key={it.name} className="inn-card relative md:grid md:grid-cols-2 md:gap-10">
                  {/* Node */}
                  <div className="absolute left-5 top-7 z-10 -translate-x-1/2 md:left-1/2">
                    <div className="relative flex h-4 w-4 items-center justify-center">
                      <div className="absolute inset-0 animate-ping rounded-full bg-ember/40" />
                      <div className="h-3 w-3 rounded-full bg-gradient-to-br from-ember to-ember-glow shadow-[0_0_20px_rgba(255,154,74,0.6)]" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className={`pl-12 md:pl-0 ${left ? "md:col-start-1 md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}>
                    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card/70 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-ember/40 md:p-7">
                      {/* glow */}
                      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ember/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-monitor/15 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className={`relative flex items-start gap-3 ${left ? "md:flex-row-reverse md:text-right" : ""}`}>
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ember/30 to-monitor/30 text-ember">
                          <Trophy className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] uppercase tracking-[0.3em] text-ember/80">{it.event}</div>
                          <h3 className="mt-1 font-display text-2xl">{it.name}</h3>
                          <div className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground ${left ? "md:justify-end" : ""}`}>
                            <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {it.host}{it.city ? `, ${it.city}` : ""}</span>
                            <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {it.date}</span>
                          </div>
                        </div>
                      </div>

                      <div className={`relative mt-5 space-y-2 text-sm ${left ? "md:text-right" : ""}`}>
                        {it.project && (
                          <div className={`flex flex-wrap items-center gap-2 text-foreground/90 ${left ? "md:justify-end" : ""}`}>
                            <Code2 className="h-3.5 w-3.5 text-ember" />
                            <span className="font-medium">{it.project}</span>
                            {it.category && (
                              <span className="rounded-full border border-monitor/30 bg-monitor/10 px-2 py-0.5 text-[10px] text-monitor">{it.category}</span>
                            )}
                          </div>
                        )}
                        {it.role && (
                          <div className={`flex items-center gap-2 text-foreground/80 ${left ? "md:justify-end" : ""}`}>
                            <User className="h-3.5 w-3.5 text-monitor" />
                            <span>{it.role}</span>
                          </div>
                        )}
                        <p className="leading-relaxed text-muted-foreground">{it.outcome}</p>

                        {it.stack && (
                          <ul className={`flex flex-wrap gap-1.5 pt-1 ${left ? "md:justify-end" : ""}`}>
                            {it.stack.map((s) => (
                              <li key={s} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-foreground/85">{s}</li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className={`relative mt-6 flex ${left ? "md:justify-end" : "justify-start"}`}>
                        <button
                          onClick={() => setActive(it)}
                          className="group/btn inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-4 py-2 text-xs font-medium text-ember backdrop-blur transition hover:bg-ember/20"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          View Participation Certificate
                        </button>
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {active && <CertificateModal item={active} onClose={() => setActive(null)} />}
    </section>
  );
}
