import models from "@/data/garment-models.json";
import type { Product } from "@/types/catalog";
import type { GarmentVisualization, ViewName } from "@/types/visualization";

/** Degrees around (0 = front) and down from the top. `fit` multiplies the distance that frames the whole garment. */
export const VIEWS: Record<ViewName, { label: string; azimuth: number; polar: number; fit: number }> = {
  threeQuarter: { label: "Three-quarter", azimuth: 32, polar: 78, fit: 1 },
  front: { label: "Front", azimuth: 0, polar: 86, fit: 1 },
  back: { label: "Back", azimuth: 180, polar: 86, fit: 1 },
  left: { label: "Left side", azimuth: 90, polar: 86, fit: 1 },
  right: { label: "Right side", azimuth: -90, polar: 86, fit: 1 },
  top: { label: "Top", azimuth: 0, polar: 24, fit: 0.86 },
  underside: { label: "Underside", azimuth: 20, polar: 148, fit: 0.86 },
};
/** Close-up points. x and y are shares of the garment's width and height; `from` is the side the camera looks from. */
export const DETAILS = [
  { id: "surface", label: "Fabric surface", x: 0.5, y: 0.5, azimuth: 14, polar: 84, distance: 0.17 },
  { id: "collar", label: "Collar", x: 0.5, y: 0.06, azimuth: 18, polar: 62, distance: 0.46 },
  { id: "hem", label: "Hem edge", x: 0.42, y: 0.985, azimuth: -20, polar: 96, distance: 0.22 },
  { id: "inside", label: "Inside", x: 0.5, y: 0.97, azimuth: 12, polar: 142, distance: 0.62 },
] as const;
export type DetailId = (typeof DETAILS)[number]["id"];

/** Illustrative surface patterns. The real fabric is agreed with each quote, so none is named as a product fact. */
export const FABRICS: Record<string, { label: string; normal: string; repeat: number; strength: number; roughness: number; sheen: number }> = {
  knit: { label: "Smooth knit", normal: "/textures/fabrics/knit-normal.webp", repeat: 200, strength: 0.55, roughness: 0.82, sheen: 0.25 },
  mesh: { label: "Open mesh", normal: "/textures/fabrics/mesh-normal.webp", repeat: 190, strength: 0.6, roughness: 0.78, sheen: 0.25 },
  pique: { label: "Pique knit", normal: "/textures/fabrics/pique-normal.webp", repeat: 170, strength: 0.6, roughness: 0.85, sheen: 0.25 },
  fleece: { label: "Brushed fleece", normal: "/textures/fabrics/fleece-normal.webp", repeat: 110, strength: 0.7, roughness: 0.96, sheen: 0.6 },
  woven: { label: "Light woven", normal: "/textures/fabrics/woven-normal.webp", repeat: 150, strength: 0.5, roughness: 0.6, sheen: 0.1 },
};
export const LINING = { normal: "/textures/fabrics/lining-normal.webp", repeat: 170, colour: "#d6d7d8" };
export const VIEWER = { fov: 28, gap: 0.035, minDistance: 0.34, minDetailDistance: 0.11, maxFit: 1.5, autoRotate: true, autoRotateSpeed: 0.42, defaultView: "threeQuarter" as ViewName };

type Entry = { fabric: string; parts: { role: string; shape: string; back: boolean; size: number[] }[] };
const entries = models as Record<string, Entry>;

/** Everything the viewer needs for one product, or null when it has no model yet. Swap `modelPath` and `texture` here for production scans. */
export function visualizationFor(p: Product): GarmentVisualization | null {
  const m = entries[p.key];
  if (!m) return null;
  return {
    productId: p.key, slug: p.slug, preview: `/images/products/${p.key}-front.webp`, fabric: m.fabric,
    parts: m.parts.map((q) => ({ role: q.role as "top" | "bottom", modelPath: `/models/garments/${q.shape}.glb`, texture: `/textures/garments/${p.key}-${q.role}.webp`, size: q.size as [number, number, number], hasBackArtwork: q.back, orientation: [0, 0, 0], scale: 1 })),
    colourVariants: [], defaultView: VIEWER.defaultView, zoom: { min: VIEWER.minDistance, maxFit: VIEWER.maxFit }, autoRotate: VIEWER.autoRotate, placeholder: true, fallback: "images",
  };
}
