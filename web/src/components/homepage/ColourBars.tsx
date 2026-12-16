"use client";
import { useState } from "react";
import { KitCanvas } from "@/components/teamwear/KitCanvas";
import { COLOURS } from "@/constants/garments";
import { readable } from "@/lib/colour";

/** The 13 standard colors as slanted bars. Point, tap or tab to see one on a jersey. */
export function ColourBars({ heading = "Thirteen standard colors" }: { heading?: string }) {
  const [c, setC] = useState(COLOURS[1]);
  return (
    <section className="cb" aria-labelledby="cb-h">
      <div className="cb-top wrap">
        <div><h2 id="cb-h">{heading}</h2><p>Try one on. Screen colors can differ a little from the finished garment.</p><p className="cb-now" role="status">{c.name}</p></div>
        <KitCanvas look={{ template: "basketball", side: "front", a: c.hex, b: c.hex === "#1a1a1a" ? "#c8202f" : "#1a1a1a" }} label={`Basketball jersey in ${c.name}`} />
      </div>
      <div className="cb-bars" role="group" aria-label="Standard colors">
        {COLOURS.map((k) => <button type="button" key={k.name} aria-pressed={k === c} className={k === c ? "on" : ""} style={{ background: k.hex, color: readable(k.hex) }} onPointerEnter={(e) => e.pointerType === "mouse" && setC(k)} onFocus={() => setC(k)} onClick={() => setC(k)}><span>{k.name}</span></button>)}
      </div>
    </section>
  );
}
