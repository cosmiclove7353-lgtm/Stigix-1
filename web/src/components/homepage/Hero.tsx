"use client";
import { useRef } from "react";
import { Logo } from "@/components/layout/Logo";
import { Btn } from "@/components/ui/Button";
import { Pic } from "@/components/ui/Picture";
import { campaign } from "@/config/site";
import { gsap, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const [h1a, h1b] = campaign.hero.split(". ");
const [r1, r2] = campaign.reveal.split(". ");

export function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP((_, safe) => {
    const q = gsap.utils.selector(root);
    const html = document.documentElement;
    gsap.matchMedia().add(MQ.any, () => {
      const mark = q(".hero-mark")[0];
      const target = () => { const r = document.querySelector<SVGElement>(".hd-logo svg")!.getBoundingClientRect(); return { left: r.left, width: r.width, top: (document.querySelector<HTMLElement>(".hd-bar")!.offsetHeight - r.height) / 2 }; };
      const home = () => ({ w: mark.offsetWidth, x: mark.offsetLeft, y: mark.offsetTop });
      html.classList.add("hero-top");
      const swap = safe!((on: boolean) => html.classList.toggle("hero-top", on));
      gsap.set(q(".hero-line span"), { yPercent: 115 });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, onUpdate: (s) => swap(s.progress < 0.4) } });
      tl.to(mark, { x: () => target().left - home().x, y: () => target().top - home().y, scale: () => target().width / home().w, duration: 0.4, ease: "power1.inOut" }, 0)
        .to(q(".hero-copy"), { yPercent: -60, autoAlpha: 0, duration: 0.16 }, 0.02)
        .fromTo(q(".hero-photo"), { clipPath: "polygon(58% 0%, 58% 0%, 42% 100%, 42% 100%)" }, { clipPath: "polygon(-16% 0%, 132% 0%, 116% 100%, -32% 100%)", duration: 0.5, ease: "power2.inOut" }, 0.16)
        .fromTo(q(".hero-scale"), { scale: 1 }, { scale: 1.09, duration: 1 }, 0)
        .fromTo(q(".hero-line span"), { yPercent: 115 }, { yPercent: 0, stagger: 0.05, duration: 0.16, ease: "power2.out" }, 0.62)
        .to({}, { duration: 0.1 }, 0.9);
      return () => html.classList.remove("hero-top");
    });
  }, { scope: root });

  return (
    <section ref={root} className="hero" aria-label="Campaign">
      <div className="hero-stage">
        <div className="hero-mark" aria-hidden="true"><Logo title="" split /></div>
        <div className="hero-photo"><div className="hero-scale"><Pic id="hero.track" priority /></div></div>
        <div className="hero-athlete"><div className="hero-scale"><Pic id="hero.athlete" priority alt="" /></div></div>
        <div className="hero-copy wrap">
          <h1><span>{h1a}.</span> <span>{h1b}</span></h1>
          <div><p>{campaign.heroSub}</p><div className="btns"><Btn href="/shop/">Explore collections</Btn><Btn href="/teamwear/design/" kind="line">Create your teamwear</Btn></div></div>
        </div>
        <p className="hero-line wrap"><i><span>{r1}.</span></i> <i><span>{r2}</span></i></p>
      </div>
    </section>
  );
}
