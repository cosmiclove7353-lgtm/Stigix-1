import data from "@/data/products.json";

export type Product = {
  slug: string; name: string; key: string; cats: string[]; type: string;
  views: string[]; back: boolean; colours: string[]; spec: string[]; sized: boolean;
};
export type Sub = { slug: string; name: string };
export type Category = { slug: string; name: string; intro: string; image: string; subs: Sub[]; template?: string };

export const products = data as Product[];

const training = (s: string): Sub => ({ slug: `training-shirt-pant-short${s}`, name: "Training Shirt, Pant & Short" });

/** Same categories, nesting and slugs as the live WooCommerce store. */
export const categories: Category[] = [
  { slug: "cricket", name: "Cricket", image: "sport.cricket", template: "cricket", intro: "Shirts and pants cut for long days in the field, with training sets to match.", subs: [{ slug: "play-shirt-pant-cricket", name: "Playing Shirt & Pant" }, training("-cricket")] },
  { slug: "soccer", name: "Soccer", image: "sport.soccer", template: "soccer", intro: "Match shirts and shorts designed as one kit, plus training sets for the week.", subs: [{ slug: "playing-shirt-short-soccer", name: "Playing Shirt & Short" }, training("-soccer")] },
  { slug: "baseball", name: "Baseball", image: "sport.baseball", template: "baseball", intro: "Button-front jerseys, T-shirts and playing pants, with matching training wear.", subs: [{ slug: "playing-jersey", name: "Playing Jersey" }, { slug: "playing-pant", name: "Playing Pant" }, training("")] },
  { slug: "basketball", name: "Basketball", image: "sport.basketball", template: "basketball", intro: "Sleeveless jerseys and shorts with bold graphics that carry through the set.", subs: [{ slug: "play-shirt-short-basketball", name: "Playing Jersey & Short" }, training("-basketball")] },
  { slug: "field-hockey", name: "Field Hockey", image: "sport.field-hockey", template: "field-hockey", intro: "Shirts paired with shorts or skirts, so one design works for every squad.", subs: [{ slug: "playing-shirt-short-field-hockey", name: "Playing Shirt & Short" }, { slug: "playing-shirt-skirt-field-hockey", name: "Playing Shirt & Skirt" }, training("-field-hockey")] },
  { slug: "track-field", name: "Track & Field", image: "sport.track-field", template: "track", intro: "Tops and bottoms for race day, with training sets for everything before it.", subs: [{ slug: "playing-shirt-short", name: "Playing Shirt & Short" }, training("-track-field")] },
  {
    slug: "performance", name: "Performance", image: "sport.performance", intro: "Track suits, fleece, hoodies, polos, wind jackets, caps and socks for the whole club.",
    subs: [
      { slug: "track-suit", name: "Track Suit" }, { slug: "fleece-full-sleeves", name: "Fleece Full Sleeves" },
      { slug: "hoodies-full-sleeves", name: "Hoodies Full Sleeves" }, { slug: "polo", name: "Polo" },
      { slug: "wind-jacket-full-sleeves", name: "Wind Jacket Full Sleeves" }, { slug: "wind-jacket-half-sleeves", name: "Wind Jacket Half Sleeves" },
      { slug: "caps", name: "Caps" }, { slug: "socks", name: "Socks" },
    ],
  },
];
export const sports = categories.filter((c) => c.template);

export const catHref = (c: string, s?: string) => `/product-category/${c}/${s ? `${s}/` : ""}`;
export const productHref = (p: Pick<Product, "slug">) => `/product/${p.slug}/`;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const inCategory = (c: Category, sub?: string) => {
  const set = sub ? [sub] : c.subs.map((s) => s.slug);
  return set.flatMap((s) => products.filter((p) => p.cats.includes(s)));
};
/** Every sport and sub-category a product sits in. */
export const placesOf = (p: Product) =>
  categories.flatMap((c) => c.subs.filter((s) => p.cats.includes(s.slug)).map((s) => ({ cat: c, sub: s })));
export const sportLabel = (p: Product) => {
  const pl = placesOf(p);
  return pl.length > 1 ? "Training, all sports" : pl[0].cat.name;
};
export const related = (p: Product, n = 4) => {
  const same = products.filter((q) => q.slug !== p.slug && q.cats.some((c) => p.cats.includes(c)));
  const i = same.findIndex((q) => q.key > p.key);
  return [...same.slice(Math.max(i, 0)), ...same.slice(0, Math.max(i, 0))].slice(0, n);
};
export const img = {
  front: (p: Pick<Product, "key">) => `/assets/products/${p.key}-front.webp`,
  back: (p: Pick<Product, "key">) => `/assets/products/${p.key}-back.webp`,
  view: (p: Pick<Product, "key">, i: number) => `/assets/products/${p.key}-${i + 1}.webp`,
};
export function search(q: string) {
  const terms = q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((p) => {
    const hay = ` ${[p.name, p.type, ...p.colours, ...placesOf(p).flatMap((x) => [x.cat.name, x.sub.name])].join(" ")} `.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
    return terms.every((t) => hay.includes(` ${t}`) || hay.includes(` ${t.replace(/s$/, "")}`));
  });
}
