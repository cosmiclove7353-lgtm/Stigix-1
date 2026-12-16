import { site } from "@/lib/site";
import { Lines } from "./motion";
import { Btn } from "./ui";

const steps = [["Share what you need", "Tell us the sport, the date you need it and roughly how many pieces."], ["Select a design", "Choose from the catalog, or send your own idea or reference."], ["Personalize it", "Set colors, names, numbers and logos in the kit designer."], ["Send sizes", "List sizes for the team in mens, womens or youth."], ["Get your quote", "STIGIX reviews the request and replies with price and order terms."]];
export function Process() {
  return (
    <section className="pr wrap" aria-labelledby="pr-h">
      <div id="pr-h"><Lines lines={["How a custom", "order starts"]} /></div>
      <ol>{steps.map(([h, p], i) => <li key={h}><span aria-hidden="true">{i + 1}</span><h3>{h}</h3><p>{p}</p></li>)}</ol>
    </section>
  );
}
export function Cta({ title = ["Tell us about", "your team"] }: { title?: string[] }) {
  return <section className="cta"><div className="wrap"><Lines lines={title} /><div><p>Email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>.</p><div className="btns"><Btn href="/contact/" kind="light">Contact STIGIX</Btn></div></div></div></section>;
}
