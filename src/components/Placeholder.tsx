"use client";
import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

/** Drop `public/images/<file>.jpg` (or .webp/.png/.jpeg) and it replaces the designed fallback automatically. */
/** Set NEXT_PUBLIC_IMAGE_EXT=jpg (one extension) once photos are in, to avoid extra 404 lookups. */
const EXT = (process.env.NEXT_PUBLIC_IMAGE_EXT ?? "webp,jpg,png,jpeg").split(",");
const dev = process.env.NODE_ENV !== "production";
interface Props { file: string; name: string; size: string; className?: string; ratio?: string; tone?: "default" | "before" | "dark"; priority?: boolean; corner?: boolean; fallbackFile?: string }

export default function Placeholder({ file, name, size, className = "", ratio = "aspect-[4/3]", tone = "default", priority = false, corner = false, fallbackFile }: Props) {
  const [i, setI] = useState(0);
  const [fb, setFb] = useState(false);
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  const src = fb && fallbackFile ? fallbackFile : file;
  const exhausted = i >= EXT.length;
  const failed = exhausted && (!fallbackFile || fb);
  useEffect(() => {
    if (exhausted && fallbackFile && !fb) { setFb(true); setI(0); }
  }, [exhausted, fallbackFile, fb]);
  const dark = tone === "dark";
  useEffect(() => {
    const el = ref.current;
    if (!el || !el.complete) return;
    if (el.naturalWidth > 0) setOk(true); else setI((n) => n + 1);
  }, [i, fb]);

  const bg = tone === "before" ? "bg-stone-300" : dark ? "bg-brand-dark" : "bg-soft";
  const mesh = dark
    ? "radial-gradient(55% 70% at 15% 20%, rgb(var(--accent-rgb)/.35), transparent 70%), radial-gradient(60% 80% at 90% 85%, rgb(var(--brand-rgb)/.75), transparent 70%), linear-gradient(135deg, rgb(var(--brand-dark-rgb)), rgb(var(--ink-rgb)))"
    : tone === "before"
      ? "radial-gradient(70% 70% at 30% 30%, rgba(120,113,108,.35), transparent 70%)"
      : "radial-gradient(60% 70% at 15% 15%, rgb(var(--accent-rgb)/.28), transparent 70%), radial-gradient(70% 80% at 90% 95%, rgb(var(--brand-rgb)/.22), transparent 70%)";
  return (
    <div className={`relative w-full overflow-hidden rounded-md ${bg} ${ratio} ${className}`}>
      {!ok && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center" style={{ backgroundImage: mesh }}>
          {!corner && <span className={`rounded-full p-3 shadow-sm ring-1 ${dark ? "bg-white/10 text-accent ring-white/20" : "bg-white/80 text-brand ring-ink/5"}`} aria-hidden><Sparkles size={18} /></span>}
          {dev && <p className={`absolute bottom-2 left-2 rounded bg-black/50 px-2 py-1 text-[10px] text-white/90 ${corner ? "top-28 bottom-auto left-auto right-3" : ""}`}>DEV · {file} · {size}</p>}
        </div>
      )}
      {!failed && !exhausted && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={ref} src={`/images/${src}.${EXT[i]}`} alt={name} loading={priority ? "eager" : "lazy"} onLoad={() => setOk(true)} onError={() => setI((n) => n + 1)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ok ? "opacity-100" : "opacity-0"}`} />
      )}
    </div>
  );
}
