import { Suspense } from "react";
import { CartView } from "@/components/local";
import { Crumbs } from "@/components/ui";
import { page } from "@/lib/meta";
export const metadata = page("/cart/", "Quote bag", "Review the designs, sizes and quantities in your quote bag.", true);
export default function Page() {
  return <div className="wrap util"><Crumbs items={[{ name: "Quote bag" }]} /><h1>Quote bag</h1><Suspense><CartView /></Suspense></div>;
}
