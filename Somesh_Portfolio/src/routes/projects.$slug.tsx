import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Github, Zap, Layers, Target } from "lucide-react";
import { getProject, PROJECTS, type ProjectDetail } from "@/data/projects";
import { MermaidDiagram } from "@/components/MermaidDiagram";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const p = getProject(params.slug);
    if (!p) return { meta: [{ title: "Project not found" }] };
    return {
      meta: [
        { title: `${p.title} — Someshkumar S` },
        { name: "description", content: p.desc.slice(0, 155) },
        { property: "og:title", content: `${p.title} — Case study` },
        { property: "og:description", content: p.desc.slice(0, 155) },
        { property: "og:type", content: "article" },
      ],
    };
  },
  loader: ({ params }) => {
    const p = getProject(params.slug);
    if (!p) throw notFound();
    return { project: p };
  },
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold">Project not found</h1>
        <p className="mt-2 text-muted-foreground">The case study you're looking for doesn't exist.</p>
        <Link to="/" className="inline-flex items-center gap-2 mt-6 glass rounded-xl px-4 py-2 text-sm">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
      </div>
    </div>
  ),
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData() as { project: ProjectDetail };

  return (
    <div className="relative min-h-screen">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className={`absolute -top-60 left-1/2 -translate-x-1/2 h-[700px] w-[700px] rounded-full bg-gradient-to-br ${p.color} opacity-25 blur-[140px]`} />
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-10 pb-24">
        {/* Back */}
        <Link
          to="/"
          hash="projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-white transition mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[color:var(--cyan-glow)] mb-4">
            <span className="h-1 w-8 bg-[color:var(--electric)]" />
            {p.tag}
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight leading-[0.95]">
            {p.title}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{p.subtitle}</p>
          <p className="mt-6 text-white/80 leading-relaxed max-w-3xl">{p.overview}</p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="text-[11px] rounded-full glass px-2.5 py-1 text-muted-foreground">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-3">
            {p.metrics.map((m) => (
              <div key={m.label} className="glass-strong rounded-2xl p-4">
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{m.label}</div>
                <div className="mt-1 font-display text-2xl font-bold text-gradient-blue">{m.value}</div>
              </div>
            ))}
          </div>
        </motion.header>

        {/* Cover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative aspect-[16/10] rounded-3xl overflow-hidden glass-strong mb-16"
        >
          <img src={p.cover} alt={`${p.title} cover`} className="absolute inset-0 h-full w-full object-cover" width={1024} height={640} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </motion.div>

        {/* Challenges */}
        <Section icon={Target} title="The challenge">
          <div className="grid md:grid-cols-3 gap-4">
            {p.challenges.map((c) => (
              <div key={c.title} className="glass-strong rounded-2xl p-5">
                <div className="font-display font-semibold">{c.title}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Solutions */}
        <Section icon={Zap} title="The solution">
          <div className="space-y-3">
            {p.solutions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-strong rounded-2xl p-5 flex gap-4"
              >
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--royal)] flex items-center justify-center shrink-0 font-mono text-sm font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="font-display font-semibold">{s.title}</div>
                  <p className="mt-1 text-sm text-white/75 leading-relaxed">{s.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Features */}
        <Section icon={Check} title="Key features">
          <div className="grid sm:grid-cols-2 gap-2.5">
            {p.features.map((f) => (
              <div key={f} className="flex items-start gap-2.5 glass rounded-xl p-3">
                <Check className="h-4 w-4 text-[color:var(--cyan-glow)] mt-0.5 shrink-0" />
                <span className="text-sm">{f}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Architecture */}
        <Section icon={Layers} title="Architecture">
          <MermaidDiagram id={p.slug} chart={p.architecture} />
        </Section>

        {/* Gallery */}
        <Section icon={Layers} title="Gallery">
          <div className="grid gap-4">
            {p.gallery.map((g, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl overflow-hidden glass-strong"
              >
                <img
                  src={g.src}
                  alt={g.caption}
                  className="w-full h-auto"
                  loading="lazy"
                  width={1024}
                  height={1024}
                />
                <figcaption className="p-4 text-xs text-muted-foreground font-mono border-t border-white/10">
                  {String(i + 1).padStart(2, "0")} · {g.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Section>

        {/* CTA + next */}
        <div className="mt-16 glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden">
          <div className={`absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br ${p.color} opacity-30 blur-3xl`} />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold">Like what you see?</h3>
              <p className="text-muted-foreground mt-1">Let's talk about building something similar.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white text-black px-4 py-2.5 text-sm font-medium"
              >
                Get in touch <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl glass px-4 py-2.5 text-sm font-medium"
              >
                <Github className="h-3.5 w-3.5" /> Source
              </a>
            </div>
          </div>
        </div>

        {/* Other projects */}
        <div className="mt-12">
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Other case studies</div>
          <div className="grid sm:grid-cols-2 gap-3">
            {PROJECTS.filter((o) => o.slug !== p.slug).map((o) => (
              <Link
                key={o.slug}
                to="/projects/$slug"
                params={{ slug: o.slug }}
                className="group glass-strong rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-0.5 transition"
              >
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${o.color} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{o.tag}</div>
                  <div className="font-display font-semibold truncate">{o.title}</div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-white transition" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-9 w-9 rounded-xl glass flex items-center justify-center">
          <Icon className="h-4 w-4 text-[color:var(--cyan-glow)]" />
        </div>
        <h2 className="font-display text-2xl font-bold">{title}</h2>
      </div>
      {children}
    </section>
  );
}
