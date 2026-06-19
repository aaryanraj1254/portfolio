import { SOCIALS } from "@/data/content";
import HeroBackground from "@/components/HeroBackground";

// Hero entrance uses pure CSS (.rise + staggered animation-delay) rather than
// Framer, so the above-the-fold LCP text paints immediately and doesn't wait on
// the async motion chunk. Reduced motion is handled globally in index.css.
export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <HeroBackground />

      <div className="section relative z-10 py-20">
        <p className="pill rise">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
          Open to full-stack &amp; DevOps roles
        </p>

        <h1
          className="rise mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          style={{ animationDelay: "0.08s" }}
        >
          Aaryan Raj
          <span className="mt-3 block text-gradient">Full-Stack Developer &amp; DevOps Engineer</span>
        </h1>

        <p
          className="rise mt-6 max-w-xl text-lg leading-relaxed text-slate-400"
          style={{ animationDelay: "0.18s" }}
        >
          I build complete products and actually ship them — React &amp; TypeScript on the front,
          Node &amp; Express on the back, containerized and deployed to AWS with Kubernetes and CI/CD.
        </p>

        <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.28s" }}>
          <a href="#truestake" className="btn-primary">
            View TrueStake case study
          </a>
          <a href={`${import.meta.env.BASE_URL}Aaryan_Raj_Resume.docx`} className="btn-ghost" download>
            Download résumé
          </a>
        </div>

        <div
          className="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
          style={{ animationDelay: "0.38s" }}
        >
          <span>{SOCIALS.location}</span>
          <span aria-hidden>·</span>
          <a className="hover:text-accent-soft" href={SOCIALS.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="hover:text-accent-soft" href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-accent-soft" href={`mailto:${SOCIALS.email}`}>
            {SOCIALS.email}
          </a>
        </div>
      </div>
    </section>
  );
}
