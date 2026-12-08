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
      gsap.set(node, { y: 0, yPercent: 100 });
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
      // transform inline (e não a classe translate-y-full): o Tailwind v4 usa a propriedade
      // `translate`, que se somaria ao transform do GSAP e deixaria a cortina presa na tela.
      style={{ transform: "translateY(100%)" }}
      className="pointer-events-none fixed inset-0 z-[60] bg-night"
    />
  );
}
