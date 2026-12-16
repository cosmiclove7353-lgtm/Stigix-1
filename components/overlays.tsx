"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useState } from "react";
import { catHref, categories, getProduct, img, productHref, search } from "@/lib/catalog";
import { actions, openOverlay, useOverlay, useStore, type BagItem } from "@/lib/store";
import { site } from "@/lib/site";
import { Sheet } from "./dialog";
import { Btn, Icon } from "./ui";
import { BuyBox } from "./buy-box";
import { Qty } from "./qty";

export function BagLine({ b }: { b: BagItem }) {
  const p = getProduct(b.slug);
  if (!p) return null;
  return (
    <li className="line">
      <Link href={productHref(p)} className="line-m" tabIndex={-1} aria-hidden="true"><Image src={img.front(p)} alt="" width={96} height={120} /></Link>
      <div>
        <h3><Link href={productHref(p)}>{b.kit?.title ?? p.name}</Link></h3>
        {b.kit ? <p>{b.kit.summary.slice(0, 3).join(". ")}</p> : <p>{[b.size && `Size ${b.size}`, b.colour].filter(Boolean).join(", ")}</p>}
        <div className="line-f"><Qty value={b.qty} onChange={(n) => actions.qty(b.id, n)} label={`Quantity of ${p.name}`} /><button type="button" className="link" onClick={() => actions.remove(b.id)} aria-label={`Remove ${p.name}`}>Remove</button></div>
      </div>
    </li>
  );
}
function Bag() {
  const bag = useStore((s) => s.bag);
  if (!bag.length) return <div className="empty"><h2>Your quote bag is empty</h2><p>Add designs you like, with sizes and quantities. STIGIX replies with a quote.</p><Btn href="/shop/">Browse designs</Btn></div>;
  return (
    <div className="bag">
      <h2>Quote bag</h2>
      <ul>{bag.map((b) => <BagLine key={b.id} b={b} />)}</ul>
      <div className="bag-end"><p>Every piece is custom made, so prices come with your quote. Nothing is charged here.</p><Btn href="/checkout/">Request a quote</Btn><Link href="/cart/" className="link">View quote bag</Link></div>
    </div>
  );
}
function Search() {
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);
  const router = useRouter();
  const hits = search(dq);
  return (
    <div className="search wrap">
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`/search/?q=${encodeURIComponent(q.trim())}`); }}>
        <input data-autofocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search designs" aria-label="Search designs" maxLength={80} />
        <Btn type="submit">Search</Btn>
      </form>
      {dq.trim() ? (
        <>
          <p role="status">{hits.length ? `${hits.length} ${hits.length === 1 ? "design" : "designs"}` : `No designs match “${dq}”. Try a sport, a garment or a color.`}</p>
          <ul className="search-hits">{hits.slice(0, 6).map((p) => <li key={p.slug}><Link href={productHref(p)}><Image src={img.front(p)} alt="" width={160} height={200} /><span>{p.name}</span></Link></li>)}</ul>
        </>
      ) : <ul className="search-sug">{["Cricket shirt", "Soccer", "Navy track suit", "Polo", "Hoody", "Field hockey skirt"].map((s) => <li key={s}><button type="button" onClick={() => setQ(s)}>{s}</button></li>)}</ul>}
    </div>
  );
}
function MobileMenu() {
  return (
    <nav aria-label="Mobile" className="mm">
      {categories.map((c, i) => (
        <details key={c.slug} name="mm" style={{ "--i": i } as React.CSSProperties}>
          <summary>{c.name}<Icon n="plus" /></summary>
          <ul><li><Link href={catHref(c.slug)}>All {c.name}</Link></li>{c.subs.map((s) => <li key={s.slug}><Link href={catHref(c.slug, s.slug)}>{s.name}</Link></li>)}</ul>
        </details>
      ))}
      <ul className="mm-more" style={{ "--i": 7 } as React.CSSProperties}>
        {[["Custom teamwear", "/teamwear/"], ["Fabrics & Colors", "/fabric-colors/"], ["Lookbook", "/lookbook/"], ["About", "/about/"], ["Contact", "/contact/"], ["Wishlist", "/wishlist/"], ["My account", "/my-account/"]].map(([n, u]) => <li key={u}><Link href={u}>{n}</Link></li>)}
      </ul>
      <p style={{ "--i": 8 } as React.CSSProperties}><a href={site.phoneHref}>{site.phone}</a></p>
    </nav>
  );
}
export function Overlays() {
  const o = useOverlay();
  const path = usePathname();
  const close = () => openOverlay(null);
  useEffect(() => { openOverlay(null); }, [path]);
  const quick = o && typeof o === "object" ? getProduct(o.quick) : undefined;
  return (
    <>
      <Sheet open={o === "bag"} onClose={close} label="Quote bag"><Bag /></Sheet>
      <Sheet open={o === "search"} onClose={close} label="Search" side="top"><Search /></Sheet>
      <Sheet open={o === "menu"} onClose={close} label="Menu" side="left"><MobileMenu /></Sheet>
      <Sheet open={!!quick} onClose={close} label="Quick view" side="center">
        {quick && <div className="qv"><div className="qv-m"><Image src={img.front(quick)} alt={`${quick.name}, front`} width={960} height={1200} sizes="480px" /></div><div><h2>{quick.name}</h2><BuyBox p={quick} /><Link className="link" href={productHref(quick)}>See all details</Link></div></div>}
      </Sheet>
    </>
  );
}
