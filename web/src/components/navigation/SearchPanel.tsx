"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { Btn } from "@/components/ui/Button";
import { img, productHref, search } from "@/lib/catalog";

export function SearchPanel() {
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);
  const router = useRouter();
  const hits = search(dq);
  return (
    <div className="search wrap">
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`/search/?q=${encodeURIComponent(q.trim())}`); }}>
        <input data-autofocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search designs" aria-label="Search designs" maxLength={80} />
        <Btn type="submit">Search</Btn>
      </form>
      {dq.trim() ? (
        <>
          <p role="status">{hits.length ? `${hits.length} ${hits.length === 1 ? "design" : "designs"}` : `No designs match “${dq}”. Try a sport, a garment or a color.`}</p>
          <ul className="search-hits">{hits.slice(0, 6).map((p) => <li key={p.slug}><Link href={productHref(p)}><Image src={img.front(p)} alt="" width={160} height={200} /><span>{p.name}</span></Link></li>)}</ul>
        </>
      ) : <ul className="search-sug">{["Cricket shirt", "Soccer", "Navy track suit", "Polo", "Hoody", "Field hockey skirt"].map((s) => <li key={s}><button type="button" onClick={() => setQ(s)}>{s}</button></li>)}</ul>}
    </div>
  );
}
