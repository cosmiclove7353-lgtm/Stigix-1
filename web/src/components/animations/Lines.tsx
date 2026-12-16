"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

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
