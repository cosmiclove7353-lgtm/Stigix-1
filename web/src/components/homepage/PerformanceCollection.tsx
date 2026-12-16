"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Pic } from "@/components/ui/Picture";
import { catHref, getCategory, img, inCategory } from "@/lib/catalog";
import { gsap, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const perf = getCategory("performance")!;
const pick = [1, 1, 2, 3, 0, 1, 3, 0];

/** A full-screen campaign image shrinks into the middle of the range it introduces. */
export function Performance() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.wide, () => {
      const hero = root.current!.querySelector<HTMLElement>(".pf-hero")!;
      const box = () => { const s = hero.parentElement!.getBoundingClientRect(); return { w: hero.offsetWidth, h: hero.offsetHeight, cx: hero.offsetLeft + hero.offsetWidth / 2, cy: hero.offsetTop + hero.offsetHeight / 2, s }; };
      const k = () => Math.max(innerWidth / box().w, innerHeight / box().h) * 1.02;
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
      tl.fromTo(hero, { scale: k, x: () => innerWidth / 2 - box().s.left - box().cx, y: () => innerHeight / 2 - box().cy - hero.parentElement!.offsetTop }, { scale: 1, x: 0, y: 0, duration: 0.7, ease: "power2.inOut" }, 0.05);
      tl.fromTo(hero.querySelector("h2"), { scale: () => 1 / k() * 2.1 }, { scale: 1, duration: 0.7, ease: "power2.inOut" }, 0.05);
      gsap.utils.toArray<HTMLElement>(".pf-tile", root.current).forEach((t, i) => tl.fromTo(t, { xPercent: i % 4 < 2 ? -70 : 70, yPercent: i < 3 ? -40 : 40, autoAlpha: 0 }, { xPercent: 0, yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0.32 + (i % 3) * 0.04));
      tl.to({}, { duration: 0.12 });
    });
  }, { scope: root });
  return (
    <section ref={root} className="pf" aria-labelledby="pf-h">
      <div className="pf-stage"><div className="pf-grid">
        {perf.subs.map((s, i) => {
          const set = inCategory(perf, s.slug);
          return (
            <Link key={s.slug} href={catHref("performance", s.slug)} className={`pf-tile t${i}`}>
              <Image src={img.front(set[pick[i] % set.length])} alt="" width={960} height={1200} sizes="(max-width:900px) 46vw, 20vw" />
              <h3>{s.name}</h3>
            </Link>
          );
        })}
        <Link href={catHref("performance")} className="pf-hero"><Pic id="campaign.spikes" sizes="100vw" /><h2 id="pf-h">Performance</h2></Link>
      </div></div>
    </section>
  );
}
