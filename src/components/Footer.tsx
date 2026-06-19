import { SOCIALS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-sm text-slate-400">
          aaryan<span className="text-accent-soft">.dev</span>
        </p>
        <div className="flex gap-6 text-sm text-slate-400">
          <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-soft">
            GitHub
          </a>
          <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-soft">
            LinkedIn
          </a>
          <a href={`mailto:${SOCIALS.email}`} className="hover:text-accent-soft">
            Email
          </a>
        </div>
        <p className="text-xs text-slate-400">© {new Date().getFullYear()} Aaryan Raj</p>
      </div>
    </footer>
  );
}
