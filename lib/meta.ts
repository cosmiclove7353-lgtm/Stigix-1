import type { Metadata } from "next";
export const page = (path: string, title: string, description: string, noindex = false): Metadata => ({
  title, description, alternates: { canonical: path },
  openGraph: { title: `${title} | STIGIX`, description, url: path, images: ["/assets/brand/share.jpg"] },
  ...(noindex ? { robots: { index: false, follow: true } } : {}),
});
