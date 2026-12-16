import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { getMedia } from "@/lib/media";

/** Button with the lean of the STIGIX wordmark. */
export function Btn({ href, kind = "solid", children, className = "", ...rest }: { href?: string; kind?: "solid" | "line" | "light"; children: ReactNode } & ComponentProps<"button">) {
  const cls = `btn btn-${kind} ${className}`;
  const inner = <span className="btn-t" data-t={typeof children === "string" ? children : undefined}>{children}</span>;
  return href ? <Link href={href} className={cls}>{inner}</Link> : <button type="button" className={cls} {...rest}>{inner}</button>;
}

/** Image from the central media config, cropped but never stretched. */
export function Pic({ id, sizes = "100vw", priority, className = "", alt }: { id: string; sizes?: string; priority?: boolean; className?: string; alt?: string }) {
  const m = getMedia(id);
  return <Image src={m.src} alt={alt ?? m.alt} fill sizes={sizes} quality={85} {...(priority ? { preload: true, loading: "eager" as const } : {})} className={`object-cover ${className}`} style={{ objectPosition: m.focus }} />;
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>{all.map((c, i) => <li key={i}>{c.href && i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>)}</ol>
    </nav>
  );
}
export const JsonLd = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
export const crumbsLd = (url: string, items: { name: string; href?: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", href: "/" }, ...items].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.href ? url + c.href : undefined })),
});

const P: Record<string, ReactNode> = {
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c.8-4.2 4-6 8-6s7.200 1.800 8 6" /></>,
  heart: <path d="M12 20.500S3.500 15.600 3.500 9.400A4.700 4.700 0 0 1 12 6.700a4.700 4.700 0 0 1 8.500 2.700c0 6.200-8.500 11.100-8.500 11.100Z" />,
  bag: <path d="M5 8h14l1 13H4L5 8Zm3.500 3V7a3.500 3.500 0 0 1 7 0v4" />,
  close: <path d="m5 5 14 14M19 5 5 19" />, menu: <path d="M3 8h18M3 16h18" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />, left: <path d="M20 12H4m6-6-6 6 6 6" />, plus: <path d="M12 5v14M5 12h14" />, minus: <path d="M5 12h14" />,
  eye: <><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z" /><circle cx="12" cy="12" r="2.800" /></>,
  chevron: <path d="m6 9 6 6 6-6" />, check: <path d="m5 12.500 4.500 4.500L19 7.500" />, filter: <path d="M3 7h18M6 12h12M10 17h4" />,
};
export const Icon = ({ n, className = "" }: { n: keyof typeof P; className?: string }) => (
  <svg viewBox="0 0 24 24" className={`icon ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true">{P[n]}</svg>
);
