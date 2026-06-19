import { TRUESTAKE } from "@/data/truestake";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import Reveal from "@/components/Reveal";

const ArrowOut = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M7 17L17 7M17 7H8M17 7v9" />
  </svg>
);

export default function TrueStakeCaseStudy() {
  return (
    <section id="truestake" className="relative scroll-mt-20 border-t border-white/5 py-24 md:py-32">
      <div className="section">
        {/* Header */}
        <p className="eyebrow">Featured case study</p>
        <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              {TRUESTAKE.name}
            </h2>
            <p className="mt-2 font-mono text-sm tracking-[0.3em] text-accent-soft">{TRUESTAKE.tagline}</p>
          </div>
          <div className="flex gap-3">
            <a href={TRUESTAKE.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Live site <ArrowOut />
            </a>
            <a href={TRUESTAKE.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              GitHub <ArrowOut />
            </a>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{TRUESTAKE.oneLiner}</p>

        {/* Problem + Stack */}
        <Reveal className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="glass p-6 lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-accent-soft">The problem</h3>
            <p className="mt-3 leading-relaxed text-slate-300">{TRUESTAKE.problem}</p>
          </div>
          <div className="glass p-6 lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-accent-soft">Tech stack</h3>
            <div className="mt-4 space-y-4">
              {Object.entries(TRUESTAKE.stack).map(([group, items]) => (
                <div key={group}>
                  <p className="mb-2 text-xs font-medium text-slate-500">{group}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((t) => (
                      <span key={t} className="tech-badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Architecture */}
        <Reveal className="mt-6">
          <ArchitectureDiagram />
        </Reveal>

        {/* Key features */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-white">Key features</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {TRUESTAKE.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.1} as="article" className="glass card-hover group flex flex-col overflow-hidden">
                {/* Screenshot drop-in slot — replace with a real capture from the live site */}
                <div
                  className="relative flex aspect-video items-center justify-center border-b border-white/10 bg-gradient-to-br from-accent/10 via-ink-800 to-ink-900"
                  aria-hidden
                >
                  <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                    {f.tag} · screenshot
                  </span>
                  <span className="pill absolute left-3 top-3">{f.tag}</span>
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-white">{f.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Biggest challenge callout */}
        <Reveal className="mt-16 overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent p-8 md:p-10">
          <p className="eyebrow">Biggest technical challenge solved</p>
          <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">{TRUESTAKE.challenge.title}</h3>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">{TRUESTAKE.challenge.body}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {TRUESTAKE.challenge.metrics.map((m) => (
              <div key={m.label} className="glass card-hover p-4">
                <dt className="text-xs uppercase tracking-widest text-slate-400">{m.label}</dt>
                <dd className="mt-1 font-semibold text-white">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
