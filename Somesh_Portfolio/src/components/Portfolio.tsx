import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate, useSpring, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ArrowUpRight,
  Download,
  Sparkles,
  Code2,
  Database,
  BarChart3,
  Brain,
  Rocket,
  GraduationCap,
  Briefcase,
  Award,
  MapPin,
  Phone,
  Send,
  Check,
  ChevronDown,
  Terminal,
  Layers,
} from "lucide-react";

import portrait from "@/assets/someshkumar-portrait.png";

// ---------------- Aurora background ----------------
function Aurora() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,theme(colors.slate.900),theme(colors.background))]" />
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-[color:var(--royal)] opacity-30 blur-[120px] animate-aurora" />
      <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[color:var(--electric)] opacity-25 blur-[140px] animate-aurora" style={{ animationDelay: "-6s" }} />
      <div className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-[color:var(--cyan-glow)] opacity-15 blur-[130px] animate-aurora" style={{ animationDelay: "-12s" }} />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_90%)]" />
    </div>
  );
}

// ---------------- Custom cursor ----------------
function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      setHover(!!el.closest("a,button,[data-cursor='hover']"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <>
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      >
        <div className={`rounded-full transition-all duration-200 ${hover ? "h-10 w-10 border border-[color:var(--electric)] bg-[color:var(--electric)]/10" : "h-2 w-2 bg-white"}`} />
      </motion.div>
    </>
  );
}

// ---------------- Loading screen ----------------
function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setPct((p) => {
        const next = p + Math.random() * 14 + 4;
        if (next >= 100) {
          clearInterval(t);
          setTimeout(onDone, 500);
          return 100;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(t);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
    >
      <div className="absolute inset-0 bg-grid-animated opacity-30" />
      <div className="relative flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="relative"
        >
          <div className="glass-strong h-24 w-24 rounded-3xl flex items-center justify-center glow-blue">
            <span className="font-display text-4xl font-bold text-gradient-blue">S</span>
          </div>
          <div className="absolute -inset-2 rounded-3xl border border-[color:var(--electric)]/40 animate-pulse-ring" />
        </motion.div>
        <div className="w-64 space-y-3">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[color:var(--cyan-glow)] to-[color:var(--electric)]"
              style={{ width: `${pct}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--electric)] animate-pulse" />
              Booting portfolio…
            </span>
            <span className="tabular-nums text-white/80">{Math.floor(pct)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ---------------- Nav ----------------
const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className={`glass rounded-2xl px-4 py-3 flex items-center justify-between transition-all ${scrolled ? "glass-strong shadow-2xl shadow-[color:var(--electric)]/10" : ""}`}>
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="relative h-8 w-8 rounded-xl bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--royal)] flex items-center justify-center font-display font-bold text-sm shadow-lg shadow-[color:var(--electric)]/50">
              S
              <div className="absolute inset-0 rounded-xl border border-white/20 group-hover:border-white/50 transition" />
            </div>
            <span className="font-display font-semibold text-sm tracking-tight">
              Someshkumar<span className="text-[color:var(--cyan-glow)]">.</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white text-black px-4 py-2 text-sm font-medium hover:bg-[color:var(--cyan-glow)] transition-colors"
            >
              Hire Me <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              className="md:hidden h-9 w-9 rounded-lg glass flex items-center justify-center"
            >
              <div className="flex flex-col gap-1">
                <span className={`block h-0.5 w-4 bg-white transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`block h-0.5 w-4 bg-white transition ${open ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 w-4 bg-white transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden glass-strong mt-2 rounded-2xl p-3 flex flex-col"
            >
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm hover:bg-white/5">
                  {n.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

// ---------------- Typewriter ----------------
function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = words[i];
    const speed = del ? 40 : 80;
    const t = setTimeout(() => {
      if (!del) {
        setTxt(cur.slice(0, txt.length + 1));
        if (txt.length + 1 === cur.length) setTimeout(() => setDel(true), 1400);
      } else {
        setTxt(cur.slice(0, txt.length - 1));
        if (txt.length - 1 === 0) {
          setDel(false);
          setI((i + 1) % words.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return (
    <span className="text-gradient-blue">
      {txt}
      <span className="inline-block w-[3px] h-[0.9em] bg-[color:var(--electric)] ml-1 align-middle animate-pulse" />
    </span>
  );
}

// ---------------- Hero ----------------
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 100, damping: 20 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-8, 8]), { stiffness: 100, damping: 20 });

  // Scroll-linked parallax for the portrait — cinematic float that reacts to page scroll.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -80]), { stiffness: 60, damping: 20 });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.4]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    el.addEventListener("mousemove", on);
    return () => el.removeEventListener("mousemove", on);
  }, [mx, my]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center pt-28 pb-16 px-4">
      <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-xs text-muted-foreground mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]"
          >
            <span className="shimmer-text block">Someshkumar.s</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-5 text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            Computer Science with Data Analytics graduate.{" "}
            <span className="text-white">Turning data into insights</span> and{" "}
            <span className="text-white">building modern digital experiences</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-5 text-base sm:text-lg font-mono h-8"
          >
            <span className="text-muted-foreground">&gt; </span>
            <Typewriter
              words={[
                "I build intelligent data-driven solutions.",
                "I design dashboards that decide.",
                "I ship modern web experiences.",
              ]}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 rounded-xl bg-white text-black px-5 py-3 text-sm font-medium overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[color:var(--cyan-glow)] to-[color:var(--electric)] opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                Hire Me <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              View Projects
            </a>
            <a
              href="/Someshkumar-Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="mt-8 flex items-center gap-4 text-muted-foreground"
          >
            {[
              { icon: Github, href: "https://github.com", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/someshkumar-s-955896282", label: "LinkedIn" },
              { icon: Mail, href: "mailto:someshkumar5459@gmail.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="h-10 w-10 rounded-xl glass flex items-center justify-center hover:text-white hover:border-[color:var(--electric)]/50 transition"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs font-mono">Coimbatore, IN</span>
          </motion.div>
        </div>

        {/* Portrait — cinematic blue lighting, parallax + floating glass frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
          style={{ rotateX: rx, rotateY: ry, y: portraitY, scale: portraitScale, opacity: portraitOpacity, transformStyle: "preserve-3d" }}
          className="relative mx-auto w-full max-w-md aspect-square [perspective:1200px]"
        >
          {/* Rotating conic light — cinematic blue rim */}
          <motion.div
            aria-hidden
            className="absolute inset-2 rounded-full opacity-60 blur-2xl"
            style={{
              background:
                "conic-gradient(from 0deg, oklch(0.45 0.22 260 / 0.7), oklch(0.68 0.22 250 / 0.9), oklch(0.85 0.15 210 / 0.7), oklch(0.45 0.22 260 / 0.7))",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
          {/* Static halo + soft rings */}
          <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-[color:var(--royal)] via-[color:var(--electric)] to-[color:var(--cyan-glow)] blur-3xl opacity-50 animate-float" />
          <motion.div
            aria-hidden
            className="absolute inset-10 rounded-full border border-white/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-16 rounded-full border border-white/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />

          {/* Floating glass frame */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-4 rounded-[2.5rem] glass-strong overflow-hidden ring-glow"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Blue cinematic wash */}
            <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--electric)]/25 via-transparent to-[color:var(--royal)]/50 mix-blend-overlay" />
            {/* Radial key light following top-right */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklab,var(--cyan-glow)_35%,transparent),transparent_60%)]" />
            <img
              src={portrait}
              alt="Someshkumar S portrait"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top scale-110"
              style={{ filter: "contrast(1.08) saturate(1.12) brightness(1.02)" }}
            />
            {/* Scanning highlight sweep */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-x-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
              animate={{ x: ["-40%", "220%"] }}
              transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
              <span className="glass rounded-full px-2.5 py-1">v2026.1</span>
              <span className="glass rounded-full px-2.5 py-1 text-[color:var(--cyan-glow)]">● live</span>
            </div>
          </motion.div>

          {/* Floating chips */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-1, 1, -1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 top-16 glass-strong rounded-2xl px-3 py-2 text-xs flex items-center gap-2 shadow-xl"
          >
            <BarChart3 className="h-4 w-4 text-[color:var(--cyan-glow)]" />
            <div>
              <div className="font-mono text-[10px] text-muted-foreground">DASHBOARDS</div>
              <div className="font-semibold">Power BI</div>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [1, -1, 1] }}
            transition={{ duration: 6, repeat: Infinity, delay: 1, ease: "easeInOut" }}
            className="absolute -right-2 top-1/3 glass-strong rounded-2xl px-3 py-2 text-xs flex items-center gap-2 shadow-xl"
          >
            <Brain className="h-4 w-4 text-[color:var(--electric)]" />
            <div>
              <div className="font-mono text-[10px] text-muted-foreground">ML / NLP</div>
              <div className="font-semibold">Python</div>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
            className="absolute -bottom-2 left-8 glass-strong rounded-2xl px-3 py-2 text-xs flex items-center gap-2 shadow-xl"
          >
            <Code2 className="h-4 w-4 text-emerald-400" />
            <div>
              <div className="font-mono text-[10px] text-muted-foreground">STACK</div>
              <div className="font-semibold">Django · React</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-6 left-0 right-0 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mx-auto max-w-6xl glass rounded-2xl px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
        >
          {[
            { k: "03+", v: "Projects Shipped" },
            { k: "08+", v: "Technologies" },
            { k: "02", v: "Certifications" },
            { k: "01", v: "Internship" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-2xl md:text-3xl font-bold text-gradient-blue tabular-nums">{s.k}</div>
              <div className="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ---------------- Section header ----------------
function SectionHeader({ tag, title, sub }: { tag: string; title: ReactNode; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-12 max-w-2xl"
    >
      <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-[color:var(--cyan-glow)] mb-4">
        <Sparkles className="h-3 w-3" /> {tag}
      </div>
      <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-gradient">
        {title}
      </h2>
      {sub && <p className="mt-3 text-muted-foreground leading-relaxed">{sub}</p>}
    </motion.div>
  );
}


// ---------------- About ----------------
function About() {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="About"
          title={<>Curious mind. <br /> Data-driven builder.</>}
          sub="I sit at the intersection of analytics and engineering — pulling signal out of noise and shipping the interfaces that make it usable."
        />
        <div className="grid lg:grid-cols-3 gap-5">
          <TiltCard className="lg:col-span-2 p-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <Terminal className="h-3.5 w-3.5" /> Summary
            </div>
            <p className="text-lg leading-relaxed text-white/85">
              I'm <span className="text-white font-medium">Someshkumar</span> — a Computer Science with Data
              Analytics graduate. I work fluently across Python, Power BI, and modern web technologies, with hands-on
              experience shipping academic products in data analytics and software development, plus internship
              exposure in mobile app development.
            </p>
            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              {[
                { icon: Brain, k: "Problem Solving", v: "Analytical mindset" },
                { icon: Layers, k: "Time Management", v: "Ship on cadence" },
                { icon: Rocket, k: "Leadership", v: "Own the outcome" },
              ].map((s) => (
                <div key={s.k} className="glass rounded-xl p-4">
                  <s.icon className="h-4 w-4 text-[color:var(--cyan-glow)] mb-2" />
                  <div className="text-sm font-semibold">{s.k}</div>
                  <div className="text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </TiltCard>
          <TiltCard className="p-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <GraduationCap className="h-3.5 w-3.5" /> Education
            </div>
            <div className="space-y-5">
              <div>
                <div className="text-sm font-semibold">B.Sc Computer Science with Data Analytics</div>
                <div className="text-xs text-muted-foreground mt-0.5">Shri Nehru Maha Vidyalaya College of Arts and Science · 2023 – 2026</div>
                <div className="text-xs font-mono text-[color:var(--cyan-glow)] mt-1">CGPA · 7.5</div>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <div className="text-sm font-semibold">Higher Secondary Certificate</div>
                <div className="text-xs text-muted-foreground mt-0.5">Chokkan Chettiar Mallammal HSS · 2022 – 2023</div>
                <div className="text-xs font-mono text-[color:var(--cyan-glow)] mt-1">76%</div>
              </div>
              <div className="h-px bg-white/10" />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Tamil", "English", "Kannada"].map((l) => (
                  <span key={l} className="text-[11px] rounded-full glass px-2 py-0.5 text-muted-foreground">{l}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 15 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      whileInView={{ opacity: [0, 1], y: [24, 0] }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className={`relative glass-strong rounded-3xl overflow-hidden group ${className}`}
    >
      <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-[color:var(--electric)]/20 via-transparent to-[color:var(--cyan-glow)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {children}
    </motion.div>
  );
}

// ---------------- Skills ----------------
const SKILLS = [
  { name: "Python", level: 90, group: "Programming", icon: Code2 },
  { name: "Java", level: 78, group: "Programming", icon: Code2 },
  { name: "JavaScript", level: 82, group: "Programming", icon: Code2 },
  { name: "HTML / CSS", level: 88, group: "Web", icon: Layers },
  { name: "Power BI", level: 92, group: "Analytics", icon: BarChart3 },
  { name: "Excel", level: 85, group: "Analytics", icon: BarChart3 },
  { name: "MySQL", level: 80, group: "Data", icon: Database },
  { name: "Django / Flask", level: 78, group: "Web", icon: Rocket },
];

function Ring({ level }: { level: number }) {
  const c = 2 * Math.PI * 32;
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
      <circle cx="40" cy="40" r="32" strokeWidth="6" className="stroke-white/10" fill="none" />
      <motion.circle
        cx="40"
        cy="40"
        r="32"
        strokeWidth="6"
        fill="none"
        stroke="url(#grad)"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c - (c * level) / 100 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      <defs>
        <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.85 0.15 210)" />
          <stop offset="100%" stopColor="oklch(0.68 0.22 250)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="Skills"
          title={<>The toolkit.</>}
          sub="A stack that spans data pipelines, analysis, and interfaces — chosen for speed of thought and shipping."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30, rotateX: -12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotateZ: -0.4, scale: 1.02 }}
              className="group relative glass-strong rounded-3xl p-6 overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_80px_-20px_color-mix(in_oklab,var(--electric)_45%,transparent)]"
            >
              <motion.div
                aria-hidden
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[color:var(--electric)]/25 blur-2xl"
                animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.7, 0.35] }}
                transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[color:var(--cyan-glow)]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center justify-between mb-4">
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="h-10 w-10 rounded-xl glass flex items-center justify-center"
                >
                  <s.icon className="h-4 w-4 text-[color:var(--cyan-glow)]" />
                </motion.div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  {s.group}
                </span>
              </div>
              <div className="relative flex items-center gap-4">
                <motion.div
                  className="relative"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                >
                  <Ring level={s.level} />
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-semibold">
                    {s.level}%
                  </div>
                </motion.div>
                <div>
                  <div className="font-display text-lg font-semibold">{s.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Intermediate</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- Projects ----------------
const PROJECTS = [
  {
    slug: "e-fine",
    tag: "01 / Fintech",
    title: "E-Fine",
    subtitle: "Online Traffic Fine Payment System",
    desc: "A full-stack platform where drivers look up vehicle-linked traffic fines, review pending dues from the database, and settle payments online with instant confirmation receipts.",
    stack: ["Django", "Python", "MySQL", "JavaScript", "HTML", "CSS"],
    color: "from-[color:var(--royal)] to-[color:var(--electric)]",
    icon: Rocket,
  },
  {
    slug: "resume-analyzer",
    tag: "02 / AI · NLP",
    title: "Resume Sentiment Analyzer",
    subtitle: "NLP-powered resume improver",
    desc: "Users upload PDFs, DOCX, or TXT resumes. The system parses Skills, Experience, and Education, runs NLP sentiment analysis to flag weak phrasing, and returns a structured report with actionable rewrites.",
    stack: ["Python", "Django", "NLP", "Machine Learning", "MySQL"],
    color: "from-[color:var(--electric)] to-[color:var(--cyan-glow)]",
    icon: Brain,
  },
  {
    slug: "complaint-intelligence",
    tag: "03 / ML · Analytics",
    title: "Proactive Complaint Intelligence",
    subtitle: "Customer signal → prevention",
    desc: "Complaint text is ingested via forms, CSVs, or APIs, categorized with NLP, then fed to ML models that forecast future complaint risk. A live dashboard surfaces alerts, trends, and preventive recommendations.",
    stack: ["React", "Flask", "Scikit-learn", "Pandas", "NLTK", "Chart.js"],
    color: "from-[color:var(--cyan-glow)] to-[color:var(--royal)]",
    icon: BarChart3,
  },
];

function ProjectCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Cursor position for the magnetic radial glow (in px, relative to card).
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx}px ${gy}px, color-mix(in oklab, var(--electric) 22%, transparent), transparent 60%)`;

  const chipContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
  };
  const chipItem = {
    hidden: { opacity: 0, y: 8, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 20 } },
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        mx.set(nx);
        my.set(ny);
        gx.set(e.clientX - r.left);
        gy.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7 }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", perspective: 1200 }}
      className="group relative glass-strong rounded-[2rem] p-6 md:p-10 overflow-hidden will-change-transform"
    >
      {/* Magnetic radial glow that follows the cursor */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: glow }}
      />
      <div className={`absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br ${p.color} opacity-20 blur-3xl group-hover:opacity-35 transition-opacity duration-700`} />
      <div className="relative grid lg:grid-cols-[1fr_1.1fr] gap-8 items-center" style={{ transform: "translateZ(30px)" }}>
        <div>
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[color:var(--cyan-glow)] mb-4">
            <span className="h-1 w-8 bg-[color:var(--electric)]" />
            {p.tag}
          </div>
          <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight">{p.title}</h3>
          <div className="mt-1 text-sm text-muted-foreground">{p.subtitle}</div>
          <p className="mt-5 text-white/75 leading-relaxed">{p.desc}</p>
          <motion.div
            variants={chipContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="mt-6 flex flex-wrap gap-1.5"
          >
            {p.stack.map((s) => (
              <motion.span
                key={s}
                variants={chipItem}
                whileHover={{ y: -2, scale: 1.06, backgroundColor: "color-mix(in oklab, var(--electric) 25%, transparent)" }}
                className="text-[11px] rounded-full glass px-2.5 py-1 text-muted-foreground hover:text-white cursor-default transition-colors"
              >
                {s}
              </motion.span>
            ))}
          </motion.div>
          <div className="mt-6 flex gap-3">
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[color:var(--cyan-glow)] transition">
              Case study <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-white transition">
              <Github className="h-3.5 w-3.5" /> Source
            </a>
          </div>
        </div>
        {/* Mockup */}
        <div className="relative aspect-[4/3] rounded-2xl glass overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-30`} />
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute top-3 left-3 right-3 h-6 rounded-lg glass flex items-center gap-1.5 px-2.5">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            <span className="ml-3 text-[10px] font-mono text-muted-foreground truncate">
              {p.title.toLowerCase().replace(/\s+/g, "-")}.app
            </span>
          </div>
          <div className="absolute inset-x-6 top-14 bottom-6 rounded-xl glass-strong p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <p.icon className="h-5 w-5 text-[color:var(--cyan-glow)]" />
              <div className="h-2 w-24 rounded-full bg-white/20" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((k) => (
                <div key={k} className="h-12 rounded-lg bg-white/5 border border-white/10 p-1.5 flex flex-col justify-between">
                  <div className="h-1 w-6 rounded-full bg-[color:var(--cyan-glow)]/60" />
                  <div className="h-2 w-8 rounded-full bg-white/30" />
                </div>
              ))}
            </div>
            <div className="flex-1 rounded-lg bg-white/5 border border-white/10 relative overflow-hidden">
              <svg viewBox="0 0 200 80" className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id={`g${i}`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.85 0.15 210)" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="oklch(0.85 0.15 210)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0,60 C30,40 50,55 80,30 C110,10 140,45 170,25 L200,20 L200,80 L0,80 Z"
                  fill={`url(#g${i})`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6 }}
                />
                <motion.path
                  d="M0,60 C30,40 50,55 80,30 C110,10 140,45 170,25 L200,20"
                  fill="none"
                  stroke="oklch(0.85 0.15 210)"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6 }}
                />
              </svg>
            </div>
            <div className="flex gap-2">
              <div className="h-6 flex-1 rounded-md bg-white/5" />
              <div className="h-6 w-12 rounded-md bg-[color:var(--electric)]/40" />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="Selected Work"
          title={<>Things I've shipped.</>}
          sub="Three products spanning fintech UX, NLP tooling, and predictive customer analytics."
        />
        <div className="space-y-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- Journey ----------------
const JOURNEY = [
  { year: "2022", title: "Higher Secondary Certificate", org: "Chokkan Chettiar Mallammal HSS", desc: "Completed HSC with 76%.", icon: GraduationCap },
  { year: "2023", title: "Started B.Sc CS + Data Analytics", org: "Shri Nehru Maha Vidyalaya College of Arts and Science", desc: "Began undergraduate program focused on analytics-first computer science.", icon: GraduationCap },
  { year: "2024", title: "Internship — Mobile App Development", org: "CANO Solutions, Gandhi Puram", desc: "Built Android features in Java, wired SQLite & Firebase, and handled testing, debugging, and performance work.", icon: Briefcase },
  { year: "2025", title: "Power BI Certifications", org: "Accent Techno Soft · Office Master", desc: "Certified in Power BI and completed hands-on workshop on modern BI reporting.", icon: Award },
  { year: "2026", title: "Graduation & Portfolio", org: "Ready for full-time roles", desc: "Shipping data analyst and web development work — actively looking for the next chapter.", icon: Rocket },
];

function Journey() {
  return (
    <section id="journey" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          tag="Journey"
          title={<>The road so far.</>}
          sub="Education, internship, certifications, and what's next — laid out chronologically."
        />
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent md:-translate-x-1/2" />
          <div className="space-y-8">
            {JOURNEY.map((j, i) => (
              <motion.div
                key={j.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-10 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"}`}
              >
                <div className={i % 2 === 0 ? "md:text-right md:pr-10" : "md:pl-10"}>
                  <div className="absolute left-0 md:left-1/2 top-1 h-8 w-8 -translate-x-0 md:-translate-x-1/2 rounded-full glass-strong flex items-center justify-center ring-glow">
                    <j.icon className="h-4 w-4 text-[color:var(--cyan-glow)]" />
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[color:var(--cyan-glow)]">{j.year}</div>
                  <h4 className="font-display text-xl font-semibold mt-1">{j.title}</h4>
                  <div className="text-sm text-muted-foreground">{j.org}</div>
                  <p className="text-sm text-white/70 mt-2 leading-relaxed">{j.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications strip */}
        <div className="mt-16 grid md:grid-cols-2 gap-4">
          {[
            { t: "Power BI Certification", o: "Accent Techno Soft" },
            { t: "Power BI Workshop", o: "Office Master" },
          ].map((c) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative glass-strong rounded-2xl p-5 flex items-center gap-4 group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--electric)]/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="relative h-12 w-12 rounded-xl bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--royal)] flex items-center justify-center">
                <Award className="h-5 w-5 text-white" />
              </div>
              <div className="relative flex-1">
                <div className="font-semibold text-sm">{c.t}</div>
                <div className="text-xs text-muted-foreground">{c.o}</div>
              </div>
              <div className="relative flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                <Check className="h-3 w-3" /> Verified
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ---------------- Contact ----------------
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          tag="Contact"
          title={<>Let's build something.</>}
          sub="Roles, freelance, collabs — my inbox is open."
        />
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-5">
          <div className="space-y-3">
            {[
              { icon: Mail, label: "Email", value: "someshkumar5459@gmail.com", href: "mailto:someshkumar5459@gmail.com" },
              { icon: Phone, label: "Phone", value: "+91 78452 50809", href: "tel:+917845250809" },
              { icon: Linkedin, label: "LinkedIn", value: "someshkumar-s", href: "https://linkedin.com/in/someshkumar-s-955896282" },
              { icon: MapPin, label: "Location", value: "Coimbatore, India" },
            ].map((c) => {
              const Comp: any = c.href ? "a" : "div";
              return (
                <Comp
                  key={c.label}
                  {...(c.href ? { href: c.href, target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex items-center gap-4 glass-strong rounded-2xl p-4 hover:border-[color:var(--electric)]/50 transition-colors"
                >
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[color:var(--royal)] to-[color:var(--electric)] flex items-center justify-center">
                    <c.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">{c.label}</div>
                    <div className="text-sm font-medium truncate">{c.value}</div>
                  </div>
                  {c.href && <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-white transition" />}
                </Comp>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
            }}
            className="relative glass-strong rounded-3xl p-6 md:p-8 overflow-hidden"
          >
            <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-[color:var(--electric)]/20 blur-3xl" />
            <div className="relative space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your name" name="name" placeholder="Jane Doe" />
                <Field label="Email" name="email" type="email" placeholder="jane@company.com" />
              </div>
              <Field label="Subject" name="subject" placeholder="Let's work together" />
              <div>
                <label className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about the project…"
                  className="mt-1.5 w-full glass rounded-xl p-3 text-sm outline-none focus:border-[color:var(--electric)]/60 transition placeholder:text-muted-foreground/60"
                />
              </div>
              <button
                type="submit"
                className="group relative w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black px-5 py-3 text-sm font-medium overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[color:var(--cyan-glow)] to-[color:var(--electric)] opacity-0 group-hover:opacity-100 transition" />
                <span className="relative flex items-center gap-2">
                  <Send className="h-4 w-4" /> Send message
                </span>
              </button>
              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-emerald-400 rounded-xl bg-emerald-400/10 border border-emerald-400/30 px-3 py-2"
                  >
                    <Check className="h-4 w-4" /> Message queued — I'll reply within 24 hours.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-1.5 w-full glass rounded-xl p-3 text-sm outline-none focus:border-[color:var(--electric)]/60 transition placeholder:text-muted-foreground/60"
      />
    </div>
  );
}

// ---------------- Footer ----------------
function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--royal)] flex items-center justify-center font-display font-bold shadow-lg shadow-[color:var(--electric)]/40">
                S
              </div>
              <span className="font-display font-semibold text-lg">Someshkumar<span className="text-[color:var(--cyan-glow)]">.</span></span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Turning data into insights and shipping interfaces that make them usable.
            </p>
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">Navigate</div>
            <div className="flex flex-col gap-2 text-sm">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="text-white/70 hover:text-white transition">{n.label}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">Elsewhere</div>
            <div className="flex flex-col gap-2 text-sm">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition">GitHub</a>
              <a href="https://linkedin.com/in/someshkumar-s-955896282" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition">LinkedIn</a>
              <a href="mailto:someshkumar5459@gmail.com" className="text-white/70 hover:text-white transition">Email</a>
              <a href="/Someshkumar-Resume.pdf" download className="text-white/70 hover:text-white transition">Resume PDF</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/5">
          <div className="text-xs text-muted-foreground font-mono">
            © {new Date().getFullYear()} Someshkumar S — Designed & Developed by Someshkumar S.
          </div>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-white transition"
          >
            <span className="h-8 w-8 rounded-full glass flex items-center justify-center group-hover:-translate-y-0.5 transition">
              <Rocket className="h-3.5 w-3.5" />
            </span>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

// ---------------- Scroll progress ----------------
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  return (
    <motion.div
      style={{ scaleX: w }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[color:var(--cyan-glow)] via-[color:var(--electric)] to-[color:var(--royal)]"
    />
  );
}

// ---------------- Page ----------------
export function Portfolio() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative min-h-screen text-white noise">
      <Aurora />
      <Cursor />
      <AnimatePresence>{loading && <Loader onDone={() => setLoading(false)} />}</AnimatePresence>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
