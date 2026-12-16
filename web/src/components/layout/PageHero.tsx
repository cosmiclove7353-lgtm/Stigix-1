import { Drift } from "@/components/animations/Drift";
import { Lines } from "@/components/animations/Lines";
import { SlantReveal } from "@/components/animations/SlantReveal";
import { Crumbs } from "@/components/ui/Breadcrumbs";
import { Pic } from "@/components/ui/Picture";

export function PageHero({ title, intro, image, crumbs }: { title: string[]; intro?: string; image?: string; crumbs: { name: string; href?: string }[] }) {
  return (
    <header className={`phero ${image ? "" : "plain"}`}>
      <div className="phero-t wrap"><Crumbs items={crumbs} /><Lines as="h1" lines={title} />{intro && <p>{intro}</p>}</div>
      {image && <SlantReveal className="phero-i" from="right"><div><Drift><Pic id={image} priority sizes="(max-width:900px) 100vw, 60vw" /></Drift></div></SlantReveal>}
    </header>
  );
}
