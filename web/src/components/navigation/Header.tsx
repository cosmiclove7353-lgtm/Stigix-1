"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { Icon } from "@/components/ui/Icon";
import { Pic } from "@/components/ui/Picture";
import { categories, catHref, getCategory, sports } from "@/lib/catalog";
import { openOverlay } from "@/stores/overlay";
import { useStore } from "@/stores/storefront";

const perf = getCategory("performance")!;
type Menu = "shop" | "sports" | "performance" | null;

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState<Menu>(null);
  const [pic, setPic] = useState("sport.performance");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const root = useRef<HTMLElement>(null);
  const bag = useStore((s) => s.bag).reduce((n, b) => n + b.qty, 0);
  const wish = useStore((s) => s.wish).length;

  const [seenPath, setSeenPath] = useState(path);
  if (seenPath !== path) { setSeenPath(path); setMenu(null); }

  useEffect(() => {
    const el = root.current!;
    let last = scrollY, queued = false;
    const run = () => {
      queued = false;
      const y = scrollY;
      el.classList.toggle("scrolled", y > 24);
      if (Math.abs(y - last) > 6) { el.classList.toggle("tucked", y > last && y > innerHeight * 0.9 && !el.contains(document.activeElement)); last = y; }
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    run();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); root.current?.querySelector<HTMLElement>(`[data-menu=${menu}]`)?.focus(); } };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [menu]);

  const hover = (m: Menu) => ({ onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType !== "mouse") return; clearTimeout(timer.current); timer.current = setTimeout(() => { setMenu(m); if (m === "performance") setPic("sport.performance"); }, m ? 90 : 200); } });
  const trigger = (m: Exclude<Menu, null>, name: string) => (
    <button type="button" data-menu={m} aria-expanded={menu === m} aria-controls="mega" className={menu === m ? "on" : ""} onClick={() => setMenu(menu === m ? null : m)} {...hover(m)}>{name}</button>
  );
  const groups = menu === "performance" ? [] : menu === "sports" ? sports : categories;
  const imgFor = menu === "sports" && pic === "sport.performance" ? "sport.cricket" : pic;

  return (
    <header ref={root} className={`hd ${menu ? "open" : ""}`} onPointerLeave={() => { clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(null), 220); }} onPointerEnter={() => clearTimeout(timer.current)}>
      <div className="hd-bar wrap">
        <nav aria-label="Main" className="hd-nav">
          {trigger("shop", "Shop")}{trigger("sports", "Sports")}{trigger("performance", "Performance")}
          <Link href="/teamwear/" {...hover(null)}>Custom teamwear</Link><Link href="/about/" {...hover(null)}>About</Link>
        </nav>
        <button type="button" className="hd-burger" onClick={() => openOverlay("menu")} aria-label="Open menu"><Icon n="menu" /></button>
        <Link href="/" className="hd-logo" aria-label="STIGIX home"><Logo title="" /></Link>
        <div className="hd-tools">
          <button type="button" onClick={() => openOverlay("search")} aria-label="Search"><Icon n="search" /></button>
          <Link href="/my-account/" aria-label="Account" className="hide-s"><Icon n="user" /></Link>
          <Link href="/wishlist/" aria-label={`Wishlist, ${wish} saved`} className="hide-s"><Icon n="heart" />{wish > 0 && <b>{wish}</b>}</Link>
          <button type="button" onClick={() => openOverlay("bag")} aria-label={`Quote bag, ${bag} items`}><Icon n="bag" />{bag > 0 && <b key={bag}>{bag > 99 ? "99+" : bag}</b>}</button>
        </div>
      </div>
      <div id="mega" className="mega" inert={!menu}>
        <div className="mega-clip"><div className="mega-in wrap">
          <div className={`mega-cols ${menu === "performance" ? "perf" : ""}`} key={menu ?? "none"}>
            {groups.map((c, i) => (
              <div key={c.slug} style={{ "--i": i } as React.CSSProperties} onPointerEnter={() => setPic(c.image)} onFocus={() => setPic(c.image)}>
                <Link href={catHref(c.slug)} className="mega-h">{c.name}</Link>
                <ul>{c.subs.map((s) => <li key={s.slug}><Link href={catHref(c.slug, s.slug)}>{s.name}</Link></li>)}</ul>
              </div>
            ))}
            {menu === "performance" && perf.subs.map((s, i) => <div key={s.slug} style={{ "--i": i } as React.CSSProperties}><Link href={catHref("performance", s.slug)} className="mega-big">{s.name}</Link></div>)}
            <div className="mega-foot" style={{ "--i": 7 } as React.CSSProperties}>
              <Link href={menu === "performance" ? catHref("performance") : "/shop/"}>{menu === "performance" ? "All Performance" : "Shop all"}</Link><Link href="/fabric-colors/">Fabrics & Colors</Link><Link href="/lookbook/">Lookbook</Link>
            </div>
          </div>
          <div className="mega-pic" aria-hidden="true">{menu && <div key={imgFor}><Pic id={imgFor} sizes="30vw" alt="" /></div>}</div>
        </div></div>
      </div>
    </header>
  );
}
