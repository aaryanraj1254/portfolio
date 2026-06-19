import { useState } from "react";
import { SOCIALS } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

// No backend in this static build, so the form composes a pre-filled email via
// the user's mail client (works everywhere, nothing to host). To capture
// submissions server-side later, swap handleSubmit for a fetch() to a serverless
// endpoint or Formspree — the markup/validation stays the same.
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Please fill in every field.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email doesn't look right.");
      return;
    }
    setError("");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${SOCIALS.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-accent/60";

  return (
    <section id="contact" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="section grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title={<>Let&apos;s build something.</>}
            subtitle="I'm actively looking for full-stack / DevOps roles. The fastest way to reach me is email — or use the form."
          />
          <div className="space-y-3">
            <a
              href={`mailto:${SOCIALS.email}`}
              className="glass card-hover flex items-center gap-3 p-4"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent-soft">@</span>
              <span className="text-sm text-slate-200">{SOCIALS.email}</span>
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass card-hover flex items-center justify-center gap-2 p-4 text-sm text-slate-200"
              >
                GitHub
              </a>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass card-hover flex items-center justify-center gap-2 p-4 text-sm text-slate-200"
              >
                LinkedIn
              </a>
            </div>
            <p className="px-1 text-sm text-slate-400">{SOCIALS.phone} · {SOCIALS.location}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="glass space-y-4 p-6">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
              Name
            </label>
            <input id="name" name="name" type="text" autoComplete="name" className={field} placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
              Email
            </label>
            <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
              Message
            </label>
            <textarea id="message" name="message" rows={5} className={`${field} resize-none`} placeholder="What's on your mind?" />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}
          {sent && !error && (
            <p role="status" className="text-sm text-accent-soft">
              Your mail client should be open — thanks for reaching out!
            </p>
          )}

          <button type="submit" className="btn-primary w-full">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
