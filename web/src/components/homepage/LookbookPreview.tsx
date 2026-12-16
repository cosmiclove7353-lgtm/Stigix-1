"use client";
import Link from "next/link";
import { useRef } from "react";
import { Logo } from "@/components/layout/Logo";
import { Btn } from "@/components/ui/Button";
import { Pic } from "@/components/ui/Picture";
import { catHref } from "@/lib/catalog";
import { gsap, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const shots = [
  { id: "campaign.baseball-swing", c: "baseball", t: "Baseball", k: "a", v: 0 }, { id: "look.dunk", c: "basketball", t: "Basketball", k: "b", v: -14 },
  { id: "look.hockey-strike", c: "field-hockey", t: "Field Hockey", k: "c", v: 12 }, { id: "look.track-turn", c: "track-field", t: "Track & Field", k: "d", v: -8 },
];
/** Collage with independent speeds. The outlined wordmark crosses behind it and fills in as it goes. */
export function LookPreview() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.wide, () => {
      const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo(".lk-word", { xPercent: 12 }, { xPercent: -22, ease: "none", scrollTrigger: st });
      gsap.fromTo(".lk-word .fill", { clipPath: "polygon(0% 0%, 0% 0%, -6% 100%, -6% 100%)" }, { clipPath: "polygon(0% 0%, 106% 0%, 100% 100%, -6% 100%)", ease: "none", scrollTrigger: { ...st, start: "top 60%", end: "bottom 70%" } });
      gsap.utils.toArray<HTMLElement>(".lk-shot", root.current).forEach((s) => gsap.fromTo(s, { yPercent: 0 }, { yPercent: Number(s.dataset.v), ease: "none", scrollTrigger: st }));
    });
  }, { scope: root });
  return (
    <section ref={root} className="lk" aria-labelledby="lk-h">
      <div className="lk-word" aria-hidden="true"><Logo title="" outline /><Logo title="" className="fill" /></div>
      <div className="wrap lk-grid">
        {shots.map((s) => <Link key={s.id} href={catHref(s.c)} className={`lk-shot ${s.k}`} data-v={s.v}><span className="lk-im"><Pic id={s.id} sizes="(max-width:900px) 90vw, 50vw" /></span><span className="lk-cap">{s.t}</span></Link>)}
        <div className="lk-t"><h2 id="lk-h">The lookbook</h2><p>Movement first. Every picture leads to the kits for that sport.</p><Btn href="/lookbook/" kind="line">Open the lookbook</Btn></div>
      </div>
    </section>
  );
}
