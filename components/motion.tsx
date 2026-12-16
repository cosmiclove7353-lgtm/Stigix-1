"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);
ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger, Flip, useGSAP };

/** One place for the conditions every section uses. */
export const MQ = { wide: "(min-width: 901px) and (prefers-reduced-motion: no-preference)", small: "(max-width: 900px) and (prefers-reduced-motion: no-preference)", any: "(prefers-reduced-motion: no-preference)" };

/** Smooth wheel scrolling on mouse devices only. Touch, keyboard and reduced motion keep native scrolling. */
export function SmoothScroll() {
  const path = usePathname();
  const lenis = useRef<Lenis>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const l = new Lenis({ lerp: 0.12, anchors: true });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    const lock = new MutationObserver(() => (document.documentElement.classList.contains("locked") ? l.stop() : l.start()));
    lock.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => { lock.disconnect(); gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);
  useEffect(() => {
    const t = setTimeout(() => { lenis.current?.resize(); ScrollTrigger.refresh(); }, 120);
    return () => clearTimeout(t);
  }, [path]);
  return null;
}

/** Headline that rises line by line from behind its own baseline. Text stays plain and selectable. */
export function Lines({ as: T = "h2", lines, className = "" }: { as?: "h1" | "h2" | "p"; lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.any, () => {
      gsap.from(ref.current!.querySelectorAll(".ln > span"), { yPercent: 115, rotate: 2, duration: 0.95, ease: "power3.out", stagger: 0.09, scrollTrigger: { trigger: ref.current, start: "top 86%", toggleActions: "play none none reverse" } });
    });
  }, { scope: ref });
  return <T ref={ref} className={className}>{lines.map((l, i) => <span className="ln" key={i}><span>{l}{i < lines.length - 1 ? " " : ""}</span></span>)}</T>;
}

/** Image window that opens along the wordmark's slant while the picture inside settles. */
export function SlantReveal({ children, className = "", from = "left" }: { children: ReactNode; className?: string; from?: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.any, () => {
      const shut = from === "left" ? "polygon(0% 0%, 0% 0%, -16% 100%, -16% 100%)" : "polygon(116% 0%, 116% 0%, 100% 100%, 100% 100%)";
      const open = from === "left" ? "polygon(0% 0%, 116% 0%, 100% 100%, -16% 100%)" : "polygon(0% 0%, 116% 0%, 100% 100%, -16% 100%)";
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 82%", toggleActions: "play none none reverse" } });
      tl.fromTo(ref.current!.firstElementChild, { clipPath: shut }, { clipPath: open, duration: 1.1, ease: "power3.inOut" });
      const im = ref.current!.querySelector("img");
      if (im) tl.fromTo(im, { scale: 1.18 }, { scale: 1, duration: 1.5, ease: "power3.out" }, 0);
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
/** Slow vertical drift for images inside fixed windows. */
export function Drift({ children, className = "", by = 8 }: { children: ReactNode; className?: string; by?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.any, () => {
      gsap.fromTo(ref.current!.firstElementChild, { yPercent: -by / 2 }, { yPercent: by / 2, ease: "none", scrollTrigger: { trigger: ref.current, scrub: true } });
    });
  }, { scope: ref });
  return <div ref={ref} className={`drift ${className}`}><div style={{ inset: `-${by / 2 + 1}% 0` }}>{children}</div></div>;
}
