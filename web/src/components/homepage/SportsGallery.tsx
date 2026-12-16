"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { Pic } from "@/components/ui/Picture";
import { catHref, img, inCategory, sports } from "@/lib/catalog";
import { gsap, ScrollTrigger, useGSAP } from "@/motion/gsap/setup";
import { MQ } from "@/motion/presets/media";

const pick: Record<string, number> = { cricket: 5, soccer: 3, baseball: 1, basketball: 6, "field-hockey": 2, "track-field": 3 };

/** Vertical scroll drives a sideways gallery on wide screens. On small screens it is a native swipe row. */
export function SportsGallery() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MQ.wide, () => {
      const el = root.current!, track = el.querySelector<HTMLElement>(".sp-track")!;
      const dist = () => track.scrollWidth - innerWidth;
      const size = () => { el.style.height = `${dist() + innerHeight}px`; };
      size();
      ScrollTrigger.addEventListener("refreshInit", size);
      const move = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
      gsap.fromTo(".sp-bar i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".sp-card", el).forEach((c) => {
        const st = { trigger: c, containerAnimation: move, start: "left right", end: "right left", scrub: true };
        gsap.fromTo(c.querySelector(".sp-img > div"), { xPercent: -7 }, { xPercent: 7, ease: "none", scrollTrigger: st });
        gsap.fromTo(c.querySelector(".sp-kit"), { x: 90 }, { x: -70, ease: "none", scrollTrigger: st });
        gsap.fromTo(c.querySelector(".sp-name"), { x: 50 }, { x: -40, ease: "none", scrollTrigger: st });
      });
      // Keyboard users: bring the focused card into view by scrolling the page.
      const focus = (e: FocusEvent) => {
        const card = (e.target as HTMLElement).closest<HTMLElement>(".sp-card");
        if (!card || !(e.target as HTMLElement).matches(":focus-visible")) return;
        const st = move.scrollTrigger!;
        window.scrollTo({ top: st.start + Math.min(1, Math.max(0, (card.offsetLeft - innerWidth * 0.15) / dist())) * (st.end - st.start) });
      };
      el.addEventListener("focusin", focus);
      return () => { ScrollTrigger.removeEventListener("refreshInit", size); el.removeEventListener("focusin", focus); el.style.height = ""; };
    });
  }, { scope: root });
  return (
    <section ref={root} className="sp" aria-labelledby="sp-h">
      <div className="sp-stage">
        <div className="sp-track">
          <div className="sp-intro"><h2 id="sp-h">Shop by sport</h2><p>Six sports. Playing kits and training sets for each, all custom made.</p></div>
          {sports.map((c) => {
            const kit = inCategory(c)[pick[c.slug]];
            return (
              <Link key={c.slug} href={catHref(c.slug)} className="sp-card">
                <div className="sp-img"><div><Pic id={c.image} sizes="(max-width:900px) 84vw, 52vw" /></div></div>
                <Image src={img.front(kit)} alt="" width={960} height={1200} sizes="(max-width:900px) 40vw, 20vw" className="sp-kit" />
                <h3 className="sp-name">{c.name}</h3>
                <span className="sp-go">{inCategory(c).length} designs <Icon n="arrow" /></span>
              </Link>
            );
          })}
        </div>
        <div className="sp-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
