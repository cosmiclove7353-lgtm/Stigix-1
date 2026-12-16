"use client";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { WishButton } from "@/components/commerce/WishButton";
import { Icon } from "@/components/ui/Icon";
import { img, productHref, sportLabel } from "@/lib/catalog";
import { openOverlay } from "@/stores/overlay";
import type { Product } from "@/types/catalog";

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
