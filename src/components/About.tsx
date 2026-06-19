import { ABOUT } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Avatar from "@/components/Avatar";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="section grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading eyebrow="About" title="The short, human version" />
          <div className="glass p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20" />
              <div>
                <p className="text-lg font-semibold text-white">Aaryan Raj</p>
                <p className="text-sm text-slate-400">CS @ SOA University · Delhi, India</p>
                <a
                  href="https://www.linkedin.com/in/aaryan-raj-8316b7215"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-accent-soft link-underline"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between border-t border-white/5 pt-3">
                <dt className="text-slate-400">Focus</dt>
                <dd className="text-slate-200">Full-stack · DevOps</dd>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-3">
                <dt className="text-slate-400">Currently</dt>
                <dd className="text-slate-200">Job hunting</dd>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-3">
                <dt className="text-slate-400">Flagship</dt>
                <dd className="text-slate-200">TrueStake</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-3 lg:pt-20">
          {ABOUT.paragraphs.map((p, i) => (
            <Reveal key={i} as="div" delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-slate-300">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
