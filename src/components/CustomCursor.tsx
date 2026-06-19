import { useEffect, useRef } from "react";

const INTERACTIVE = 'a, button, input, textarea, label, [role="button"], summary';

// Desktop-only custom cursor: a precise dot + a trailing ring that grows over
// interactive elements. Never mounts on touch / coarse-pointer devices, and
// bails out for users who prefer reduced motion (native cursor stays).
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Desktop-only: primary input must hover precisely (rules out touch/coarse).
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduce) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    document.body.classList.add("custom-cursor-active");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let running = false;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
      ensure();
    };

    // The ring eases toward the pointer; once it catches up we STOP scheduling
    // frames so the page can reach idle (saves CPU, no permanent rAF loop).
    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      const size = ring.classList.contains("is-hovering") ? 26 : 17;
      ring.style.transform = `translate3d(${rx - size}px, ${ry - size}px, 0)`;
      if (Math.abs(mx - rx) < 0.2 && Math.abs(my - ry) < 0.2) {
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

    const onOver = (e: Event) => {
      if ((e.target as Element).closest?.(INTERACTIVE)) {
        ring.classList.add("is-hovering");
        ensure();
      }
    };
    const onOut = (e: Event) => {
      if ((e.target as Element).closest?.(INTERACTIVE)) {
        ring.classList.remove("is-hovering");
        ensure();
      }
    };
    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      visible = false;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("mouseout", onOut, true);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("mouseout", onOut, true);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} aria-hidden />
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} aria-hidden />
    </>
  );
}
