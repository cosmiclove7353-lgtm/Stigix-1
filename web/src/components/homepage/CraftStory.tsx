"use client";
import { useRef } from "react";
import { Btn } from "@/components/ui/Button";
import { ClothLens } from "@/components/animations/ClothLens";
import { Pic } from "@/components/ui/Picture";
import { gsap, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const layers = [
  { id: "fabric.weave-red", h: "Wicking fabric, as standard", p: "Most STIGIX apparel is made with quality wicking fabrics, unless your request calls for something else." },
  { id: "fabric.seam", h: "Cut and sewn", p: "Standard cut and sew construction, from jerseys and playing pants to fleece and wind jackets." },
  { id: "fabric.sublimated", h: "Or sublimated, edge to edge", p: "Sublimation puts custom colors and graphics into the cloth, so a design can run across the whole garment." },
];
/** Magnified cloth pulls back, then each picture wipes over the last along the slant. */
export function Craft() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.any, () => {
      const im = gsap.utils.toArray<HTMLElement>(".cf-img", root.current), tx = gsap.utils.toArray<HTMLElement>(".cf-tx", root.current);
      root.current!.classList.add("live");
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true } });
      tl.fromTo(im[0].firstElementChild, { scale: 3.4 }, { scale: 1.15, duration: 1, ease: "power1.out" }, 0);
      [1, 2].forEach((i) => {
        tl.fromTo(im[i], { clipPath: "polygon(116% 0%, 148% 0%, 132% 100%, 100% 100%)" }, { clipPath: "polygon(0% 0%, 148% 0%, 132% 100%, -16% 100%)", duration: 0.7, ease: "power1.inOut" }, i - 0.1)
          .fromTo(im[i].firstElementChild, { scale: 1.3 }, { scale: 1, duration: 1.1 }, i - 0.1)
          .to(tx[i - 1], { yPercent: -30, autoAlpha: 0, duration: 0.25 }, i)
          .fromTo(tx[i], { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.3 }, i + 0.25);
      });
      tl.to({}, { duration: 0.4 });
      return () => root.current?.classList.remove("live");
    });
  }, { scope: root });
  return (
    <section ref={root} className="cf" aria-label="Fabric and construction">
      <div className="cf-stage">
        <div className="cf-imgs">{layers.map((l) => <div key={l.id} className="cf-img"><div><Pic id={l.id} /></div></div>)}</div>
        <ClothLens />
        <div className="cf-panel"><div className="cf-txs">{layers.map((l) => <div key={l.id} className="cf-tx"><h2>{l.h}</h2><p>{l.p}</p></div>)}</div><Btn href="/fabric-colors/" kind="line">Fabrics and colors</Btn></div>
      </div>
    </section>
  );
}
