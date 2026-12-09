"use client";
import { useState } from "react";
import { siteConfig as s } from "@/config/siteConfig";
import BeforeAfter from "./BeforeAfter";

/** Home-page before/after with tabs. Uses the first entries of `siteConfig.gallery` (images: gallery-<id>-before/after). */
export default function HomeSlider() {
  const items = s.gallery.slice(0, 4);
  const [i, setI] = useState(0);
  const g = items[i];
  return (
    <div>
      <div role="tablist" className="mb-5 flex flex-wrap gap-2">
        {items.map((r, n) => (
          <button
            key={r.id}
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${n === i ? "bg-ink text-white" : "text-ink/70 ring-1 ring-ink/15 hover:bg-soft"}`}
          >
            {r.category}
          </button>
        ))}
      </div>
      <BeforeAfter key={g.id} slug={`gallery-${g.id}`} before={`Dirty ${g.category}`} after={`Clean ${g.category}`} />
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="font-display text-xl font-light">{g.title}</p>
        <p className="text-sm text-ink/60">{g.note}</p>
      </div>
    </div>
  );
}
