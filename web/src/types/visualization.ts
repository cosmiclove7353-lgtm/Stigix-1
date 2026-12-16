export type ViewName = "threeQuarter" | "front" | "back" | "left" | "right" | "top" | "underside";
export type GarmentPart = { role: "top" | "bottom"; modelPath: string; texture: string; size: [number, number, number]; hasBackArtwork: boolean; orientation: [number, number, number]; scale: number };
export type GarmentVisualization = {
  productId: string; slug: string; preview: string; fabric: string; parts: GarmentPart[];
  /** Colour options of the same model. The catalogue lists each colour as its own product, so this is empty for now. */
  colourVariants: { name: string; texture: string }[];
  defaultView: ViewName; zoom: { min: number; maxFit: number }; autoRotate: boolean;
  /** True while the model is a demonstration model generated from product drawings. */
  placeholder: boolean; fallback: "images";
};
/** What the buttons can ask the camera to do. */
export type CameraHandle = { view: (v: ViewName) => void; detail: (id: string) => void; zoom: (dir: 1 | -1) => void; turn: (azimuth: number, polar: number) => void; reset: () => void };
