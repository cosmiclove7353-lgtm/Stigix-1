"use client";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { img, productHref, sportLabel, type Product } from "@/lib/catalog";
import { actions, openOverlay, useStore } from "@/lib/store";
import { Icon } from "./ui";

export function WishButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const on = useStore((s) => s.wish).includes(slug);
  return (
    <button type="button" className={`wish ${on ? "on" : ""} ${className}`} aria-pressed={on} aria-label={`${on ? "Remove" : "Save"} ${name} ${on ? "from" : "to"} wishlist`} onClick={() => actions.wish(slug)}>
      <Icon n="heart" />
    </button>
  );
}

/** `morph` links the image to the product page. Use it on one list per page only. */
export function ProductCard({ p, morph, sizes = "(max-width:700px) 50vw, 25vw", eager }: { p: Product; morph?: boolean; sizes?: string; eager?: boolean }) {
  const front = <Image src={img.front(p)} alt="" width={960} height={1200} sizes={sizes} loading={eager ? "eager" : "lazy"} className="card-f" />;
  return (
    <article className="card" data-slug={p.slug}>
      <div className="card-m">
        {morph ? <ViewTransition name={`p-${p.slug}`} share="morph" default="none">{front}</ViewTransition> : front}
        {p.back && <span className="card-b" aria-hidden="true"><Image src={img.back(p)} alt="" width={960} height={1200} sizes={sizes} loading="lazy" /></span>}
        <WishButton slug={p.slug} name={p.name} />
        <button type="button" className="quick" onClick={() => openOverlay({ quick: p.slug })}><Icon n="eye" /><span>Quick view</span></button>
      </div>
      <h3><Link href={productHref(p)}>{p.name}</Link></h3>
      <p>{sportLabel(p)}</p>
    </article>
  );
}
