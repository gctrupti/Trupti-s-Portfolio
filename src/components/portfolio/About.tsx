import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { n: 0 };
    const tween = gsap.to(obj, {
      n: value,
      duration: 2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
      onUpdate: () => { el.textContent = Math.floor(obj.n).toString() + suffix; },
    });
    return () => { tween.kill(); };
  }, [value, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { label: "Projects Completed", value: 6, suffix: "+" },
  { label: "Technologies Learned", value: 28, suffix: "+" },
  { label: "Hackathons", value: 7, suffix: "" },
  { label: "Internships", value: 3, suffix: "" },
  { label: "GitHub Contributions", value: 420, suffix: "+" },
];

export function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-line", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
      gsap.from(".about-stat", {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-stats", start: "top 85%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <p className="about-line text-[11px] uppercase tracking-[0.3em] text-ember">01 — About</p>
            <h2 className="about-line mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
              A story written in <em className="text-gradient-ember not-italic">code</em>, cloud and curiosity.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
            <p className="about-line text-pretty">
              I'm Trupti — a Computer Science student at AMC Engineering College, building toward a 2027 graduation with a current SGPA of 8.6. My journey started with the simple curiosity of making a button do something on a page, and grew into shipping full-stack systems with real authentication, cloud databases and live dashboards.
            </p>
            <p className="about-line text-pretty">
              Along the way I've interned as a Web Developer at <span className="text-foreground">Crawl corp india</span>, competed in hackathons at MIT Bengaluru and beyond, and explored the parts of engineering that fascinate me most — cloud, DevOps and data analytics. I care about software that is fast, honest about what it does, and a little bit beautiful.
            </p>
            <p className="about-line text-pretty text-muted-foreground">
              Right now I'm sharpening my fundamentals across the AWS stack, refining my React patterns, and learning to think in pipelines — both data and CI/CD.
            </p>
          </div>
        </div>

        <div className="about-stats mt-20 grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="about-stat glass rounded-2xl p-5">
              <div className="font-display text-3xl text-gradient-ember md:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
