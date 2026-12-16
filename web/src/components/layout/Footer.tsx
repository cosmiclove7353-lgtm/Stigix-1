import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { site } from "@/config/site";
import { categories, catHref, getCategory } from "@/lib/catalog";

const cols: [string, [string, string][]][] = [
  ["Sports", categories.filter((c) => c.template).map((c) => [c.name, catHref(c.slug)])],
  ["Performance", getCategory("performance")!.subs.map((s) => [s.name, catHref("performance", s.slug)])],
  ["Teamwear", [["Custom teamwear", "/teamwear/"], ["Design your kit", "/teamwear/design/"], ["Fabrics & Colors", "/fabric-colors/"], ["Lookbook", "/lookbook/"], ["Shop all", "/shop/"]]],
  ["Help", [["Contact", "/contact/"], ["Size guide", "/size-guide/"], ["FAQs", "/faq/"], ["Orders and returns", "/shipping-returns/"], ["My account", "/my-account/"], ["About", "/about/"]]],
];
export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft-top">
        <div className="ft-contact">
          <p>Talk to STIGIX</p>
          <a href={`mailto:${site.email}`}>{site.email}</a><a href={site.phoneHref}>{site.phone}</a>
        </div>
        <nav aria-label="Footer" className="ft-cols">
          {cols.map(([h, ls]) => <div key={h}><h2>{h}</h2><ul>{ls.map(([n, u]) => <li key={u}><Link href={u}>{n}</Link></li>)}</ul></div>)}
        </nav>
      </div>
      <div className="ft-mark" aria-hidden="true"><Logo title="" split /></div>
      <div className="wrap ft-end"><p>© 2026 STIGIX</p><ul><li><Link href="/terms-conditions/">Terms & Conditions</Link></li><li><Link href="/privacy-policy/">Privacy Policy</Link></li></ul></div>
    </footer>
  );
}
