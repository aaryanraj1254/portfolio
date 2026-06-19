import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// GPU-cheap animated backdrop: 3 blurred gradient orbs that drift via CSS
// keyframes (compositor-only transforms) + a faint grid that parallaxes a few
// pixels with the pointer on fine-pointer devices. No canvas, no particle lib.
export default function HeroBackground() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const grid = gridRef.current;
    if (!grid) return;

    let raf = 0;
    let running = false;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    // Eases the grid toward a pointer-driven offset, then stops scheduling once
    // it settles — no permanent rAF loop when the pointer is still.
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      grid.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - cx) < 0.1 && Math.abs(ty - cy) < 0.1) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const ensure = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2 * 12; // -12..12 px
      ty = (e.clientY / window.innerHeight - 0.5) * 2 * 12;
      ensure();
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Parallax grid */}
      <div
        ref={gridRef}
        className="absolute -inset-12 opacity-[0.22] will-change-transform"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,107,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(124,107,255,0.10) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 75% 55% at 40% 38%, #000 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 55% at 40% 38%, #000 35%, transparent 100%)",
        }}
      />

      {/* Drifting orbs (transform/opacity only) */}
      <span className="orb orb-a" />
      <span className="orb orb-b" />
      <span className="orb orb-c" />
    </div>
  );
}
