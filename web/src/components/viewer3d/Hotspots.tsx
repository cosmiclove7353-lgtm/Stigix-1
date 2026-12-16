"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Raycaster, Vector3, type Group } from "three";
import { DETAILS, type DetailId } from "@/config/visualization";
import type { GarmentPart } from "@/types/visualization";

const SPOTS: { id: DetailId; x: number; y: number }[] = [{ id: "collar", x: 0.5, y: 0.17 }, { id: "surface", x: 0.5, y: 0.5 }, { id: "hem", x: 0.56, y: 0.95 }];
type Box = React.RefObject<HTMLDivElement | null>;

/** Markers over the garment. They are ordinary page buttons; SpotTracker keeps them on the cloth. */
export function Hotspots({ ref, active, part, onPick }: { ref: Box; active: boolean; part: GarmentPart; onPick: (id: DetailId) => void }) {
  return (
    <div ref={ref} className={`spots ${active ? "" : "is-off"}`} inert={!active}>
      {SPOTS.map((s) => (s.id === "collar" && part.role !== "top" ? null : <button key={s.id} type="button" className="spot" data-spot={s.id} aria-label={`Look closer: ${DETAILS.find((d) => d.id === s.id)!.label}`} onClick={() => onPick(s.id)}><span>{DETAILS.find((d) => d.id === s.id)!.label}</span></button>))}
    </div>
  );
}

/** Finds the cloth under each marker once, then moves the buttons with the camera. Hides them while the front faces away. */
export function SpotTracker({ box, part, centre, garment }: { box: Box; part: GarmentPart; centre: number; garment: React.RefObject<Group | null> }) {
  const points = useRef<Map<string, Vector3>>(null);
  useFrame(({ camera, size }) => {
    if (!box.current || !garment.current) return;
    if (!points.current) {
      garment.current.updateMatrixWorld(true);
      points.current = new Map(SPOTS.map((s) => {
        const at = new Vector3((s.x - 0.5) * part.size[0], centre + (0.5 - s.y) * part.size[1], 3);
        return [s.id, new Raycaster(at, new Vector3(0, 0, -1)).intersectObject(garment.current!, true)[0]?.point ?? at.setZ(part.size[2] / 2)];
      }));
    }
    const away = camera.position.z < 0.35 * camera.position.length();
    for (const el of box.current.querySelectorAll<HTMLElement>(".spot")) {
      const v = points.current.get(el.dataset.spot!)!.clone().project(camera);
      el.style.transform = `translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px) translate(-50%, -50%)`;
      el.classList.toggle("is-off", away); el.tabIndex = away ? -1 : 0;
    }
  });
  return null;
}
