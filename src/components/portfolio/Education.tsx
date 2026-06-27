import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".edu-card", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={ref} className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-ember">06 — Education</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
            Foundation in <em className="text-gradient-ember not-italic">Computer Science</em>.
          </h2>
        </div>

        <div className="edu-card relative overflow-hidden rounded-3xl border border-white/10 bg-card p-8 md:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-monitor/15 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ember/40 to-monitor/40">
                <GraduationCap className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <h3 className="font-display text-2xl">B.E. in Computer Science</h3>
                <p className="mt-1 text-ember">AMC Engineering College</p>
                <p className="mt-1 text-sm text-muted-foreground">2023 — 2027 · Bengaluru, India</p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-display text-5xl text-gradient-ember">8.6</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Current SGPA</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
