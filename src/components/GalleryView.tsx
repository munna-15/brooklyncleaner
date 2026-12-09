"use client";
import { useState } from "react";
import { siteConfig as s } from "@/config/siteConfig";
import BeforeAfter from "./BeforeAfter";
const cats = ["All", "Kitchen", "Bathroom", "Living Room", "Commercial"];
export default function GalleryView() {
  const [c, setC] = useState("All");
  const items = s.gallery.filter((g) => c === "All" || g.category === c);
  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Projects</p>
          <h2 className="h2">Real jobs. Real results.</h2>
        </div>
        <p className="max-w-sm text-ink/70">Drag each slider to compare. Photos are taken on the day and never retouched.</p>
      </div>
      <div role="tablist" className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
        {cats.map((x) => (
          <button key={x} role="tab" aria-selected={x === c} onClick={() => setC(x)} className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition ${x === c ? "bg-ink text-white" : "text-ink/70 ring-1 ring-ink/15 hover:bg-soft"}`}>{x}</button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((g) => (
          <article key={g.id} className="rounded-3xl border border-ink/10 bg-white p-3 shadow-layered md:p-4">
            <BeforeAfter slug={`gallery-${g.id}`} before={`Dirty ${g.category}`} after={`Clean ${g.category}`} />
            <div className="px-2 pb-2 pt-5 md:px-3">
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-brand">{g.category}</p>
              <h3 className="mt-1.5 font-display text-2xl font-light">{g.title}</h3>
              <p className="mt-1 text-sm text-ink/70">{g.note}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
