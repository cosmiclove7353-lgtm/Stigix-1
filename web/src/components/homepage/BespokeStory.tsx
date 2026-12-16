"use client";
import { useRef, useState } from "react";
import { KitCanvas, type KitLook } from "@/components/teamwear/KitCanvas";
import { Btn } from "@/components/ui/Button";
import { campaign } from "@/config/site";
import { gsap, ScrollTrigger, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const steps: { h: string; p: string; look: KitLook }[] = [
  { h: "Start from a design", p: "Pick a pre-designed team kit for your sport, or bring your own idea as a bespoke request.", look: { template: "baseball", side: "front" } },
  { h: "Make it your colors", p: "Choose from 13 standard colors. Sublimation and bulk orders can use custom colors.", look: { template: "baseball", side: "front", a: "#12234a", b: "#c8202f" } },
  { h: "Add names and numbers", p: "Send your roster with the request. Each shirt can carry its own name and number.", look: { template: "baseball", side: "back", a: "#12234a", b: "#c8202f", name: "Your name", number: "07" } },
  { h: "Size the whole team", p: "Mens, womens and youth, XSmall to XXXL, in North American sizing or custom sizes.", look: { template: "baseball", side: "back", a: "#ffffff", b: "#7c1c2b", name: "Captain", number: "10" } },
];
/** The shirt stays still while the story changes it. Colors are applied live to a real STIGIX design. */
export function Bespoke() {
  const root = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".bs-step", root.current).forEach((s, i) => ScrollTrigger.create({ trigger: s, start: "top 62%", end: "bottom 62%", onToggle: (t) => t.isActive && setN(i) }));
    gsap.matchMedia().add(MQ.wide, () => {
      gsap.fromTo(".bs-kit", { rotate: -5, scale: 0.9 }, { rotate: 3, scale: 1.02, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } });
    });
  }, { scope: root });
  return (
    <section ref={root} className="bs wrap" aria-labelledby="bs-h">
      <div className="bs-view"><div className="bs-kit"><div className="bs-flip" key={steps[n].look.side}><KitCanvas look={steps[n].look} label={`Team jersey preview: ${steps[n].h}`} /></div></div></div>
      <div className="bs-text">
        <h2 id="bs-h">{campaign.team}</h2>
        <ol>{steps.map((s, i) => <li key={s.h} className={`bs-step ${i === n ? "on" : ""}`}><h3>{s.h}</h3><p>{s.p}</p></li>)}</ol>
        <Btn href="/teamwear/design/">Design your teamwear</Btn>
      </div>
    </section>
  );
}
