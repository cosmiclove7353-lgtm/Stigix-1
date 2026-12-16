import type { Metadata } from "next";
import { Bespoke } from "@/components/homepage/BespokeStory";
import { Statement } from "@/components/homepage/BrandStatement";
import { ColourBars } from "@/components/homepage/ColourBars";
import { Craft } from "@/components/homepage/CraftStory";
import { Hero } from "@/components/homepage/Hero";
import { LookPreview } from "@/components/homepage/LookbookPreview";
import { Process } from "@/components/homepage/OrderProcess";
import { Performance } from "@/components/homepage/PerformanceCollection";
import { Signature } from "@/components/homepage/SignatureDesigns";
import { SportsGallery } from "@/components/homepage/SportsGallery";
import { Cta } from "@/components/layout/ContactBand";

export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return <><Hero /><Statement /><SportsGallery /><Signature /><Performance /><Bespoke /><Craft /><ColourBars /><LookPreview /><Process /><Cta /></>;
}
