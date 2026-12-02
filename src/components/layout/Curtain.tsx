import { useEffect, useRef } from "react";
import { useNavigation } from "react-router";
import gsap from "gsap";

/** Cortina entre páginas: sobe ao iniciar a navegação e sai pelo topo quando termina. */
export function Curtain() {
  const el = useRef<HTMLDivElement>(null);
  const cover = useRef<gsap.core.Tween | null>(null);
  const { state } = useNavigation();

  useEffect(() => {
    if (!el.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = el.current;
    if (state === "loading") {
      gsap.set(node, { yPercent: 100 });
      cover.current = gsap.to(node, { yPercent: 0, duration: 0.45, ease: "power3.inOut" });
    } else if (cover.current) {
      const tween = cover.current;
      cover.current = null;
      tween.then(() => gsap.to(node, { yPercent: -100, duration: 0.55, ease: "power3.inOut" }));
    }
  }, [state]);

  return (
    <div
      ref={el}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] translate-y-full bg-night"
    />
  );
}
