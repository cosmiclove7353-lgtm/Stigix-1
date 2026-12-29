"use client";
import { useRef } from "react";
import { Logo } from "@/components/layout/Logo";
import { Btn } from "@/components/ui/Button";
import { Pic } from "@/components/ui/Picture";
import { campaign } from "@/config/site";
import { gsap, ScrollTrigger, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const [h1a, h1b] = campaign.hero.split(". ");
const [r1, r2] = campaign.reveal.split(". ");
const [lead, ...tail] = r1.split(" ");

/** Where the garment sits inside its transparent image (4312 x 2228), as fractions of the image height. */
const GARMENT = { ratio: 4312 / 2228, top: 184 / 2228, bottom: 1436 / 2228, width: 846 / 2228, hem: -0.029 };
/** Closing poster: tallest garment as a share of the screen, and px kept clear below the navigation or first line, above the second line, and at the sides. */
const POSTER = { height: 0.75, above: 12, below: 16, side: 24 };
/** Same condition as the stacked poster in home.css: first line above the garment instead of beside it. */
const STACKED = "(max-width: 900px), (max-aspect-ratio: 11/10)";
/** Idle sway: px each side, px up and down from rest, degrees each way, seconds per cycle. */
const SWAY = { x: 8, y: 5, tilt: 2, cycle: 5.5 };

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
      const place = q(".hero-place")[0], sway = q(".hero-sway")[0], shade = q(".hero-shade")[0];
      // The garment's size and position inside .hero-place, before any scroll movement.
      const garment = () => {
        const h = place.offsetHeight, img = Math.max(h, place.offsetWidth / GARMENT.ratio);
        const [fx, fy] = getComputedStyle(place.querySelector("img")!).objectPosition.split(" ").map((v) => parseFloat(v) / 100), crop = (h - img) * fy;
        return { img, off: (place.offsetWidth - img * GARMENT.ratio) * (fx - 0.5), o: h * 0.36, tall: (GARMENT.bottom - GARMENT.top) * img, mid: crop + ((GARMENT.top + GARMENT.bottom) / 2) * img, hem: crop + GARMENT.bottom * img };
      };
      // Offset and scale that fit the garment between the two closing lines once .hero-scale has reached 1.09.
      const rest = () => {
        const box = place.parentElement!, g = garment(), pivot = box.offsetHeight * 0.6, one = q(".hl-1")[0];
        const top = (matchMedia(STACKED).matches ? one.offsetTop + one.offsetHeight : document.querySelector<HTMLElement>(".hd-bar")!.offsetHeight) + POSTER.above, bottom = q(".hl-2")[0].offsetTop - POSTER.below;
        const scale = Math.min(bottom - top, innerHeight * POSTER.height, ((innerWidth - POSTER.side * 2) * (GARMENT.bottom - GARMENT.top)) / GARMENT.width) / (g.tall * 1.09);
        return { scale, x: -g.off * scale, y: ((top + bottom) / 2 - box.offsetTop - pivot) / 1.09 + pivot - place.offsetTop - g.o - scale * (g.mid - g.o) };
      };
      const under = { xPercent: -50, x: () => garment().off + garment().img * GARMENT.hem, y: () => garment().hem, width: () => garment().img * 0.34 };
      gsap.set(q(".hero-line span"), { yPercent: 115, y: 0 });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, onUpdate: (s) => swap(s.progress < 0.4) } });
      tl.to(mark, { x: () => target().left - home().x, y: () => target().top - home().y, scale: () => target().width / home().w, duration: 0.4, ease: "power1.inOut" }, 0)
        .to(q(".hero-copy"), { yPercent: -60, autoAlpha: 0, duration: 0.16 }, 0.02)
        .fromTo(q(".hero-photo"), { clipPath: "polygon(58% 0%, 58% 0%, 42% 100%, 42% 100%)" }, { clipPath: "polygon(-16% 0%, 132% 0%, 116% 100%, -32% 100%)", duration: 0.5, ease: "power2.inOut" }, 0.16)
        .fromTo(q(".hero-scale"), { scale: 1 }, { scale: 1.09, duration: 1 }, 0)
        .fromTo(q(".hero-line span"), { yPercent: 115 }, { yPercent: 0, stagger: 0.05, duration: 0.16, ease: "power2.out" }, 0.62)
        .fromTo(place, { x: 0, y: 0, scale: 1 }, { x: () => rest().x, y: () => rest().y, scale: () => rest().scale, duration: 0.5, ease: "power2.inOut" }, 0.16)
        .fromTo(q(".hero-band"), { yPercent: 260, y: 0 }, { yPercent: 0, y: 0, duration: 0.5, ease: "power2.inOut" }, 0.16)
        .fromTo(shade, { ...under, autoAlpha: 0 }, { ...under, autoAlpha: 1, duration: 0.2, ease: "power2.inOut" }, 0.46)
        .to({}, { duration: 0.1 }, 0.9);
      // Idle sway: one loop, faded in once the red field fills the view and paused when the view leaves.
      const sw = { t: 0, amp: 0 };
      const draw = () => gsap.set(sway, { x: SWAY.x * sw.amp * Math.sin(sw.t), y: SWAY.y * sw.amp * Math.cos(sw.t), rotation: SWAY.tilt * sw.amp * Math.sin(sw.t) });
      const loop = gsap.to(sw, { t: Math.PI * 2, duration: SWAY.cycle, ease: "none", repeat: -1, paused: true, onUpdate: draw });
      const fade = gsap.to(sw, { amp: 1, duration: 1.2, ease: "sine.inOut", paused: true, overwrite: false, onReverseComplete: () => { draw(); loop.pause(); } });
      ScrollTrigger.create({ trigger: root.current, start: () => `top+=${(root.current!.offsetHeight - innerHeight) * 0.66} top`, end: "bottom 30%", onToggle: (s) => { if (s.isActive) { loop.play(); fade.play(); } else fade.reverse(); } });
      return () => { html.classList.remove("hero-top"); gsap.set(sway, { clearProps: "transform" }); };
    });
  }, { scope: root });

  return (
    <section ref={root} className="hero" aria-label="Campaign">
      <div className="hero-stage">
        <div className="hero-mark" aria-hidden="true"><Logo title="" split /></div>
        <div className="hero-photo"><div className="hero-scale"><div className="hero-band"><Pic id="hero.track" priority /></div></div></div>
        <p className="hero-line"><i className="hl-1"><span><b>{lead}</b> <b>{tail.join(" ")}.</b></span></i> <i className="hl-2"><span>{r2}</span></i></p>
        <div className="hero-athlete"><div className="hero-scale"><div className="hero-place"><div className="hero-shade" /><div className="hero-sway"><Pic id="hero.athlete" priority alt="" sizes="(max-width: 900px) 260vw, 130vw" /></div></div></div></div>
        <div className="hero-copy wrap">
          <h1><span>{h1a}.</span> <span>{h1b}</span></h1>
          <div><p>{campaign.heroSub}</p><div className="btns"><Btn href="/shop/">Explore collections</Btn><Btn href="/teamwear/design/" kind="line">Create your teamwear</Btn></div></div>
        </div>
      </div>
    </section>
  );
}
