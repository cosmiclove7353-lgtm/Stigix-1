import { Suspense } from "react";
import { WishlistView } from "@/components/local";
import { Crumbs } from "@/components/ui";
import { page } from "@/lib/meta";
export const metadata = page("/wishlist/", "Wishlist", "Designs you have saved on this device.", true);
export default function Page() {
  return <div className="wrap util"><Crumbs items={[{ name: "Wishlist" }]} /><h1>Wishlist</h1><Suspense><WishlistView /></Suspense></div>;
}
