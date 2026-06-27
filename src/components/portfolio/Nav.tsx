import { useEffect, useState } from "react";


const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "innovation", label: "Innovation" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = "home";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= 120) current = it.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 40;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed left-1/2 top-4 z-50 hidden -translate-x-1/2 md:block transition-all duration-500 ${
          scrolled ? "scale-95" : "scale-100"
        }`}
      >
        <div className="glass-strong flex items-center gap-1 rounded-full px-2 py-2 shadow-glass">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => go(it.id)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                active === it.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active === it.id && (
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-ember to-ember-glow" />
              )}
              <span className="relative">{it.label}</span>
            </button>
          ))}
          <a
            href="/gctrupti_resume.pdf"
            download
            className="ml-1 rounded-full bg-foreground/10 px-4 py-1.5 text-xs font-medium text-foreground hover:bg-foreground/15"
          >
            Resume
          </a>
        </div>
      </nav>

      {/* Mobile */}
      <div className="fixed inset-x-3 top-3 z-50 md:hidden">
        <div className="glass-strong flex items-center justify-between rounded-full px-4 py-2.5">
          <span className="font-display text-sm tracking-widest">G·C·T</span>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-px w-5 bg-foreground transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-foreground transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </button>
        </div>
        {open && (
          <div className="glass-strong mt-2 rounded-3xl p-3">
            {items.map((it) => (
              <button
                key={it.id}
                onClick={() => go(it.id)}
                className={`block w-full rounded-2xl px-4 py-2 text-left text-sm ${
                  active === it.id ? "bg-primary text-primary-foreground" : "text-foreground/80"
                }`}
              >
                {it.label}
              </button>
            ))}
            <a href="/gctrupti_resume.pdf" download className="mt-1 block rounded-2xl bg-foreground/10 px-4 py-2 text-sm">
              Resume
            </a>
          </div>
        )}
      </div>
    </>
  );
}
