import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Play, Pause, Volume2, VolumeX, Github, Linkedin, Mail, ArrowDown, Download } from "lucide-react";
const heroVideo = "/videos/intro.mp4";
import { Particles } from "./Particles";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(wrapRef.current, { opacity: 0, duration: 1.6, ease: "power3.out" });
      gsap.from(nameRef.current?.querySelectorAll(".char") ?? [], {
        yPercent: 110,
        opacity: 0,
        rotateX: -40,
        stagger: 0.04,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.4,
      });
      gsap.from(subRef.current?.children ?? [], {
        y: 24,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        delay: 1.1,
      });
      gsap.from(ctaRef.current?.children ?? [], {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        delay: 1.5,
      });
    });
    return () => ctx.revert();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    const b = bgVideoRef.current;
    if (!v) return;
    if (v.paused) {
  void v.play();
  void b?.play();
  setPlaying(true);
}
    else { v.pause(); b?.pause(); setPlaying(false); }
  };
  const toggleMute = () => {
  const v = videoRef.current;
  const b = bgVideoRef.current;

  if (!v) return;

  const newMuted = !v.muted;

  v.muted = newMuted;

  if (b) {
    b.muted = newMuted;
  }

  setMuted(newMuted);
};

  const name = "G C TRUPTI";

  return (
    <section id="home" ref={wrapRef} className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Blurred background video */}
      <video
        ref={bgVideoRef}
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-3xl"
        aria-hidden
      />
      {/* Cinematic gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,oklch(0.74_0.18_55/0.28),transparent_55%),radial-gradient(ellipse_at_75%_70%,oklch(0.55_0.16_245/0.25),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/55 to-background" />

      {/* Particles */}
     <Particles density={120} />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
        {/* Main video frame */}
        <div className="group relative mb-10 w-full max-w-2xl">
          <div className="absolute -inset-6 rounded-[2.2rem] bg-gradient-to-tr from-ember/40 via-transparent to-monitor/40 blur-2xl opacity-70" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-ember">
            <video
              ref={videoRef}
              src={heroVideo}
              autoPlay
              loop
              muted
              playsInline
              className="aspect-video w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(0.78_0.18_55/0.18),transparent_40%),radial-gradient(ellipse_at_bottom_right,oklch(0.6_0.16_245/0.15),transparent_45%)]" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />

            {/* Controls */}
            <div className="absolute bottom-3 right-3 flex gap-2">
              <button
                onClick={togglePlay}
                aria-label={playing ? "Pause" : "Play"}
                className="glass-strong flex h-9 w-9 items-center justify-center rounded-full text-foreground transition hover:scale-105"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="glass-strong flex h-9 w-9 items-center justify-center rounded-full text-foreground transition hover:scale-105"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> Available for opportunities
        </p>

        <h1
          ref={nameRef}
          className="font-display text-5xl font-light leading-[0.95] tracking-tight text-balance md:text-7xl lg:text-[6.5rem]"
        >
          {name.split("").map((c, i) => (
            <span key={i} className="char inline-block">
              {c === " " ? "\u00A0" : c}
            </span>
          ))}
        </h1>

        <div ref={subRef} className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm md:text-base">
          <span className="text-gradient-ember font-medium">Full Stack Developer</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span className="text-foreground/80">DevOps Enthusiast</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span className="text-foreground/80">Data Analytics Practitioner</span>
        </div>

        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          Passionate about building scalable web applications, cloud-powered solutions, and data-driven digital experiences.
        </p>

        <div ref={ctaRef} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/gctrupti_resume.pdf"
            download
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-ember to-ember-glow px-6 py-3 text-sm font-medium text-primary-foreground shadow-ember transition hover:scale-[1.03]"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition hover:bg-white/10"
          >
            View Projects
          </button>
          <div className="ml-1 flex items-center gap-1">
            {[
              { Icon: Github, href: "https://github.com/gctrupti", label: "GitHub" },
              { Icon: Linkedin, href: "https://linkedin.com/in/gctrupti", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:gc.trupti16@gmail.com", label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition hover:scale-110 hover:text-ember"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          <span>Scroll</span>
          <ArrowDown className="h-4 w-4 animate-scroll-bounce text-ember" />
        </div>
      </div>
    </section>
  );
}
