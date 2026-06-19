import { useState } from "react";

// Renders the headshot at /aaryan.jpg, falling back to an "AR" monogram if the
// file isn't present yet — so the layout never breaks. Lazy + async decoded.
export default function Avatar({ className = "h-20 w-20", rounded = "rounded-2xl" }: { className?: string; rounded?: string }) {
  const [ok, setOk] = useState(true);

  if (!ok) {
    return (
      <div
        className={`${className} ${rounded} grid place-items-center bg-gradient-to-br from-accent-soft to-accent-deep text-xl font-bold text-ink-950`}
        aria-label="Aaryan Raj"
      >
        AR
      </div>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}aaryan.jpg`}
      alt="Aaryan Raj, full-stack and DevOps engineer"
      loading="eager"
      decoding="async"
      width={160}
      height={160}
      onError={() => setOk(false)}
      className={`${className} ${rounded} object-cover object-top ring-2 ring-accent/40`}
    />
  );
}
