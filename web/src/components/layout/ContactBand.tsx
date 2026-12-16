import { Lines } from "@/components/animations/Lines";
import { Btn } from "@/components/ui/Button";
import { site } from "@/config/site";

export function Cta({ title = ["Tell us about", "your team"] }: { title?: string[] }) {
  return <section className="cta"><div className="wrap"><Lines lines={title} /><div><p>Email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>.</p><div className="btns"><Btn href="/contact/" kind="light">Contact STIGIX</Btn></div></div></div></section>;
}
