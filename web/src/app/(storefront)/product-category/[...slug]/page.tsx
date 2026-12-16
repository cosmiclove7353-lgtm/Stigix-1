import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Listing } from "@/components/products/ProductListing";
import { crumbsLd, JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/config/site";
import { categories, catHref, getCategory, inCategory } from "@/lib/catalog";
import { page } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.flatMap((c) => [{ slug: [c.slug] }, ...c.subs.map((s) => ({ slug: [c.slug, s.slug] }))]);
const find = (slug: string[]) => {
  const cat = getCategory(slug[0]);
  const sub = cat?.subs.find((s) => s.slug === slug[1]);
  return !cat || slug.length > 2 || (slug[1] && !sub) ? null : { cat, sub };
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = find((await params).slug);
  if (!r) return {};
  const name = r.sub ? `${r.cat.name} ${r.sub.name}` : r.cat.name;
  const n = inCategory(r.cat, r.sub?.slug).length;
  return page(catHref(r.cat.slug, r.sub?.slug), `Custom ${name}`, `${n} custom made ${name.toLowerCase()} ${n === 1 ? "design" : "designs"} from STIGIX. ${r.cat.intro}`);
}
export default async function Page({ params }: Props) {
  const r = find((await params).slug);
  if (!r) notFound();
  const { cat, sub } = r;
  const crumbs = [{ name: cat.name, href: catHref(cat.slug) }, ...(sub ? [{ name: sub.name, href: catHref(cat.slug, sub.slug) }] : [])];
  return (
    <>
      <PageHero title={[cat.name]} intro={sub ? sub.name : cat.intro} image={cat.image} crumbs={crumbs} />
      <Listing key={sub?.slug ?? cat.slug} items={inCategory(cat, sub?.slug)} cat={cat} sub={sub?.slug} />
      <JsonLd data={crumbsLd(site.url, crumbs)} />
    </>
  );
}
