"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { getProduct, search } from "@/lib/catalog";
import { actions, useStore } from "@/lib/store";
import { ProductCard } from "./card";
import { Listing } from "./listing";
import { BagLine } from "./overlays";
import { RequestForm } from "./request-form";
import { Btn } from "./ui";

export function Recent({ slug }: { slug: string }) {
  const recent = useStore((s) => s.recent);
  useEffect(() => actions.seen(slug), [slug]);
  const list = recent.filter((s) => s !== slug).map(getProduct).filter((p) => !!p).slice(0, 4);
  if (!list.length) return null;
  return <section className="wrap rel" aria-labelledby="rc-h"><h2 id="rc-h">Recently viewed</h2><div className="grid g4">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div></section>;
}
export function WishlistView() {
  const list = useStore((s) => s.wish).map(getProduct).filter((p) => !!p);
  if (!list.length) return <div className="empty"><h2>Nothing saved yet</h2><p>Press the heart on any design to keep it here, on this device.</p><Btn href="/shop/">Browse designs</Btn></div>;
  return <div className="grid g4">{list.map((p) => <ProductCard key={p.slug} p={p} morph />)}</div>;
}
export function CartView() {
  const bag = useStore((s) => s.bag);
  if (!bag.length) return <div className="empty"><h2>Your quote bag is empty</h2><p>Add designs with sizes and quantities, then ask for a quote.</p><Btn href="/shop/">Browse designs</Btn></div>;
  const n = bag.reduce((x, b) => x + b.qty, 0);
  return (
    <div className="two">
      <ul className="lines">{bag.map((b) => <BagLine key={b.id} b={b} />)}</ul>
      <aside className="sum"><h2>Summary</h2><dl><div><dt>Designs</dt><dd>{bag.length}</dd></div><div><dt>Pieces</dt><dd>{n}</dd></div><div><dt>Price</dt><dd>With your quote</dd></div></dl><Btn href="/checkout/">Request a quote</Btn><button type="button" className="link" onClick={() => actions.clear()}>Empty bag</button></aside>
    </div>
  );
}
export function CheckoutView() {
  const bag = useStore((s) => s.bag);
  const lines = bag.map((b) => { const p = getProduct(b.slug); return `${b.qty} × ${p?.name}${b.size ? `, size ${b.size}` : ""}, ${b.colour} (${b.slug})`; });
  const n = bag.reduce((x, b) => x + b.qty, 0);
  return (
    <div className="two">
      <div><RequestForm kind="Quote request" summary={lines.length ? `Designs:\n${lines.join("\n")}` : ""} items={n || 1} cta="Send quote request" messageLabel={bag.length ? "Team sizes, names, numbers, dates (optional)" : "What do you need?"} onSent={() => setTimeout(() => actions.clear(), 0)} /></div>
      <aside className="sum"><h2>Your designs</h2>{bag.length ? <ul className="lines">{bag.map((b) => <BagLine key={b.id} b={b} />)}</ul> : <p>No designs in your quote bag. You can still describe what you need, or <Link href="/shop/">browse designs</Link>.</p>}<p className="note">No payment is taken on this website. STIGIX replies with a price and the order terms.</p></aside>
    </div>
  );
}
export function SearchView() {
  const q = useSearchParams().get("q")?.slice(0, 80) ?? "";
  const hits = search(q);
  return (
    <>
      <div className="wrap ph"><h1>{q ? `Results for “${q}”` : "Search"}</h1>
        <form action="/search/" className="ph-s" role="search"><input type="search" name="q" defaultValue={q} key={q} aria-label="Search designs" placeholder="Search designs" /><Btn type="submit">Search</Btn></form></div>
      {q && (hits.length ? <Listing key={q} items={hits} showSport /> : <div className="wrap"><div className="empty"><h2>No designs match “{q}”</h2><p>Try a sport, a garment or a color. Or ask for it as a custom design.</p><Btn href="/teamwear/design/">Design your teamwear</Btn></div></div>)}
    </>
  );
}
export function AccountView() {
  const { profile, requests } = { profile: useStore((s) => s.profile), requests: useStore((s) => s.requests) };
  const wish = useStore((s) => s.wish).length;
  return (
    <div className="two">
      <div>
        <h2>Your details</h2>
        <form className="form" key={profile.email} onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); const g = (k: string) => String(d.get(k) ?? "").trim(); actions.profile({ name: g("name"), email: g("email"), phone: g("phone"), team: g("team") }); (e.currentTarget.querySelector("[role=status]") as HTMLElement).textContent = "Details saved on this device."; }}>
          <div className="f2"><div className="f"><label htmlFor="ac-n">Name</label><input id="ac-n" name="name" autoComplete="name" defaultValue={profile.name} /></div><div className="f"><label htmlFor="ac-e">Email</label><input id="ac-e" name="email" type="email" autoComplete="email" defaultValue={profile.email} /></div></div>
          <div className="f2"><div className="f"><label htmlFor="ac-p">Phone</label><input id="ac-p" name="phone" type="tel" autoComplete="tel" defaultValue={profile.phone} /></div><div className="f"><label htmlFor="ac-t">Team or organization</label><input id="ac-t" name="team" autoComplete="organization" defaultValue={profile.team} /></div></div>
          <Btn type="submit">Save details</Btn><p role="status" className="note" />
        </form>
        <h2>Request history</h2>
        {requests.length ? <ul className="hist">{requests.map((r) => <li key={r.date}><span>{new Date(r.date).toLocaleDateString("en-CA", { dateStyle: "medium" })}</span><span>{r.kind}{r.ref && `, ${r.ref}`}</span><span>{r.delivery === "sandbox" ? "Saved, test mode" : r.delivery === "email" ? "Opened in email" : "Sent"}</span></li>)}</ul> : <p>Requests you send from this device will be listed here.</p>}
      </div>
      <aside className="sum"><h2>On this device</h2><p>Your details, wishlist and request history are kept in this browser only. There is no password, and other devices won&apos;t show them.</p><Link href="/wishlist/" className="link">Wishlist ({wish})</Link><button type="button" className="link" onClick={() => actions.forget()}>Clear everything saved here</button></aside>
    </div>
  );
}
