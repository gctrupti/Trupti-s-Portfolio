import { Mail, Github, Linkedin, ArrowUpRight, Download } from "lucide-react";


export function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card p-10 md:p-16">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-ember/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-monitor/20 blur-3xl" />
          <div className="relative">
            <p className="text-[11px] uppercase tracking-[0.3em] text-ember">07 — Contact</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-6xl">
              Let's make something <em className="text-gradient-ember not-italic">memorable</em>.
            </h2>
            <p className="mt-5 max-w-xl text-muted-foreground">
              I'm open to internships, full-stack roles and collaborative projects. The fastest way to reach me is email — I usually reply within a day.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="mailto:gc.trupti16@gmail.com" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-ember to-ember-glow px-6 py-3 text-sm font-medium text-primary-foreground shadow-ember transition hover:scale-[1.03]">
                <Mail className="h-4 w-4" /> gc.trupti16@gmail.com <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="https://github.com/gctrupti" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium hover:bg-white/10">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/g-c-trupti-03a06729b/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium hover:bg-white/10">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
  href="https://docs.google.com/forms/d/1T2xQ_OB5wDIV-kmMXsdYtY9WVJkmkxq2g7_GSRmBA78/edit"
  target="_blank"
  rel="noopener noreferrer"
  className="group inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-6 py-3 text-sm font-medium text-ember backdrop-blur transition hover:bg-ember/20"
>
  <Download className="h-4 w-4" />
  Request Resume
  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
</a>
            </div>

            <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 text-sm text-muted-foreground md:grid-cols-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/60">Location</div>
                <div className="mt-1 text-foreground/85">Bengaluru, India</div>
              </div>
              {/* <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/60">Phone</div>
                <div className="mt-1 text-foreground/85">+91 70193 29757</div>
              </div> */}
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/60">Status</div>
                <div className="mt-1 text-foreground/85">Open to opportunities</div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground md:flex-row">
          <p>© 2026 G C Trupti — Handcrafted with care.</p>
          <p className="font-mono">Built with React · Three.js · GSAP</p>
        </footer>
      </div>
    </section>
  );
}
