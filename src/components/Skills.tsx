import { SKILLS } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="section">
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills, grouped by how I actually use them"
          subtitle="Not a logo wall — these are the tools I reach for across the stack, from UI to production."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s, i) => (
            <Reveal key={s.group} delay={(i % 3) * 0.08} className="glass card-hover p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
                {s.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="tech-badge">
                    {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
