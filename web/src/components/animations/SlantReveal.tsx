"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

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
