import type { Metadata } from "next";
import { Bespoke } from "@/components/home/bespoke";
import { ColourBars } from "@/components/home/colours";
import { Craft } from "@/components/home/craft";
import { Hero } from "@/components/home/hero";
import { LookPreview } from "@/components/home/look";
import { Performance } from "@/components/home/performance";
import { Signature } from "@/components/home/signature";
import { SportsGallery } from "@/components/home/sports";
import { Statement } from "@/components/home/statement";
import { Cta, Process } from "@/components/blocks";

export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return <><Hero /><Statement /><SportsGallery /><Signature /><Performance /><Bespoke /><Craft /><ColourBars /><LookPreview /><Process /><Cta /></>;
}
