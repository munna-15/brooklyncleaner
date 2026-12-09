"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Placeholder from "./Placeholder";

interface Props { slug: string; before: string; after: string; size?: string }

/** Images used: public/images/<slug>-before.jpg and <slug>-after.jpg */
export default function BeforeAfter({ slug, before, after, size = "1200x800px" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const move = (x: number) => { const r = ref.current?.getBoundingClientRect(); if (r) setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100))); };
  return (
    <div ref={ref} className="relative aspect-[3/2] w-full touch-pan-y select-none overflow-hidden rounded-md"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => { if (e.buttons || e.pointerType === "touch") move(e.clientX); }}>
      <Placeholder file={`${slug}-after`} name={`After: ${after}`} size={size} ratio="h-full" className="!rounded-none" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Placeholder file={`${slug}-before`} name={`Before: ${before}`} size={size} ratio="h-full" tone="before" className="!rounded-none" />
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white">Before</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink">After</span>
      <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <button aria-label="Drag to compare before and after" role="slider" aria-valuenow={Math.round(pos)} aria-valuemin={0} aria-valuemax={100}
          onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5)); }}
          className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white shadow-layered">
          <ChevronLeft size={16} /><ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
