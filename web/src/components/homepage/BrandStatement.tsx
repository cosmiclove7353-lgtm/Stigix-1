"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const text = "We take custom sports apparel from concept to reality. Pre-designed team kits or one-off bespoke requests, cut and sewn or sublimated in quality fabrics.";
/** Words take on ink as you read down the page. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.any, () => {
      gsap.fromTo(ref.current!.querySelectorAll("span"), { color: "#767676" }, { color: "#171717", stagger: 0.08, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 48%", scrub: true } });
    });
  }, { scope: ref });
  return <section className="st wrap" aria-label="About STIGIX"><p ref={ref}>{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p></section>;
}
