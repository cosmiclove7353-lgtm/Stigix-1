import { Suspense } from "react";
import { CheckoutView } from "@/components/local";
import { Crumbs } from "@/components/ui";
import { page } from "@/lib/meta";
export const metadata = page("/checkout/", "Request a quote", "Send your chosen designs to STIGIX for a quote.", true);
export default function Page() {
  return <div className="wrap util"><Crumbs items={[{ name: "Request a quote" }]} /><h1>Request a quote</h1><Suspense><CheckoutView /></Suspense></div>;
}
