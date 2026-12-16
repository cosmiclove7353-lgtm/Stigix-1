import { Suspense } from "react";
import { AccountView } from "@/components/local";
import { Crumbs } from "@/components/ui";
import { page } from "@/lib/meta";
export const metadata = page("/my-account/", "My account", "Your saved details and request history.", true);
export default function Page() {
  return <div className="wrap util"><Crumbs items={[{ name: "My account" }]} /><h1>My account</h1><Suspense><AccountView /></Suspense></div>;
}
