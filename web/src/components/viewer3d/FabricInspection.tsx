"use client";
import { DETAILS, FABRICS, type DetailId } from "@/config/visualization";
import type { GarmentVisualization } from "@/types/visualization";

const NOTE: Record<DetailId, string> = {
  surface: "Come in close to see how the surface catches the light.", collar: "Look into the open collar, down to the lining.",
  hem: "The hem is folded under, so the edge has real thickness.", inside: "Look up through the hem at the inside of the garment.",
};
export function FabricInspection({ model, at, onPick }: { model: GarmentVisualization; at: DetailId; onPick: (id: DetailId) => void }) {
  const list = DETAILS.filter((d) => d.id !== "collar" || model.parts[0].role === "top");
  return (
    <div className="v3-fab">
      <div className="v3-views" role="group" aria-label="Fabric details">{list.map((d) => <button key={d.id} type="button" className="v3-pill" aria-pressed={at === d.id} onClick={() => onPick(d.id)}>{d.label}</button>)}</div>
      <p aria-live="polite">{NOTE[at]} Shown as {FABRICS[model.fabric].label.toLowerCase()}, for illustration. Your fabric is agreed with your quote.</p>
    </div>
  );
}
