"use client";
import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import type { Mesh } from "three";
import { useGarmentMaterials } from "@/components/viewer3d/MaterialController";
import type { GarmentPart } from "@/types/visualization";

/** One garment: the printed outside and the lining, which share their shape. */
export function GarmentModel({ part, fabric, y }: { part: GarmentPart; fabric: string; y: number }) {
  const { scene } = useGLTF(part.modelPath, false, false);
  const { outer, lining } = useGarmentMaterials(part.texture, fabric);
  const { meshes, scale, centre } = useMemo(() => {
    const found: Mesh[] = [];
    scene.traverse((o) => { if ((o as Mesh).isMesh) found.push(o as Mesh); });
    const node = found[0].parent!.scale.x * found[0].scale.x;
    found[0].geometry.computeBoundingBox();
    const b = found[0].geometry.boundingBox!;
    return { meshes: found, scale: node, centre: [((b.min.x + b.max.x) / 2) * node, ((b.min.y + b.max.y) / 2) * node, ((b.min.z + b.max.z) / 2) * node] };
  }, [scene]);
  return (
    <group position={[-centre[0], y - centre[1], -centre[2]]} rotation={part.orientation} scale={scale * part.scale}>
      {meshes.map((m) => <mesh key={m.uuid} geometry={m.geometry} material={(m.material as { name?: string }).name === "Lining" ? lining : outer} />)}
    </group>
  );
}
