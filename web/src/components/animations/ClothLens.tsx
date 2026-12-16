"use client";
import { useEffect, useRef } from "react";

const ZOOM = 2.6;

/** A slanted magnifier that follows the mouse over the fabric photographs. Decorative: the pictures are complete without it. */
export function ClothLens() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const lens = ref.current!, area = lens.parentElement!;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = area.getBoundingClientRect(), under = document.elementsFromPoint(e.clientX, e.clientY).find((n) => n.closest(".cf-img, .cf-panel"));
      const pic = under?.closest(".cf-img")?.querySelector("img");
      lens.classList.toggle("on", !!pic);
      if (!pic) return;
      const b = pic.getBoundingClientRect(), k = Math.max(b.width / pic.naturalWidth, b.height / pic.naturalHeight), w = pic.naturalWidth * k, h = pic.naturalHeight * k;
      const px = e.clientX - b.left + (w - b.width) / 2, py = e.clientY - b.top + (h - b.height) / 2;
      lens.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%)`;
      lens.style.backgroundImage = `url("${pic.currentSrc}")`; lens.style.backgroundSize = `${w * ZOOM}px ${h * ZOOM}px`;
      lens.style.backgroundPosition = `${lens.clientWidth / 2 - px * ZOOM}px ${lens.clientHeight / 2 - py * ZOOM}px`;
    };
    const off = () => lens.classList.remove("on");
    area.addEventListener("pointermove", move, { passive: true }); area.addEventListener("pointerleave", off);
    return () => { area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", off); };
  }, []);
  return <div ref={ref} className="lens" aria-hidden="true" />;
}
