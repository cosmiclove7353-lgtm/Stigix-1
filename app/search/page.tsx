import { Suspense } from "react";
import { SearchView } from "@/components/local";
import { page } from "@/lib/meta";
export const metadata = page("/search/", "Search", "Search STIGIX designs by sport, garment or color.", true);
export default function Page() { return <Suspense fallback={<div className="wrap ph"><h1>Search</h1></div>}><SearchView /></Suspense>; }
