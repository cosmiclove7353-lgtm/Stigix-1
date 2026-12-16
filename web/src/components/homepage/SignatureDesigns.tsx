"use client";
import { useRef } from "react";
import { Lines } from "@/components/animations/Lines";
import { ProductCard } from "@/components/products/ProductCard";
import { Btn } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getProduct } from "@/lib/catalog";

const picks = ["csp-f", "soccershirt-short-g", "bpss-2", "field-hockeyshirt-skirt-g", "track-suit-b", "fleece-hoodyfull-sleeves-d", "polo-b", "bpsp-2", "track-and-fieldtop-bottom-a", "win-jacketfull-sleeves-b"].map((s) => getProduct(s)!);
export function Signature() {
  const rail = useRef<HTMLDivElement>(null);
  const go = (d: number) => rail.current!.scrollBy({ left: d * rail.current!.clientWidth * 0.75, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <section className="sg" aria-labelledby="sg-h">
      <div className="wrap sg-top"><div id="sg-h"><Lines lines={["Signature designs"]} /></div><div className="sg-nav"><button type="button" onClick={() => go(-1)} aria-label="Previous designs"><Icon n="left" /></button><button type="button" onClick={() => go(1)} aria-label="Next designs"><Icon n="arrow" /></button></div></div>
      <div ref={rail} className="rail" tabIndex={0} role="group" aria-label="Signature designs, scroll sideways">{picks.map((p) => <ProductCard key={p.slug} p={p} morph sizes="(max-width:900px) 60vw, 24vw" />)}</div>
      <div className="wrap"><Btn href="/shop/" kind="line">See all 107 designs</Btn></div>
    </section>
  );
}
