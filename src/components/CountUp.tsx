"use client";
import { useEffect, useRef, useState } from "react";

const easeOutQuart = (p: number) => 1 - Math.pow(1 - p, 4);
const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
/** 0 → 1 quickly, holds while the number climbs, then eases back to 0 as it lands. */
const envelope = (p: number) =>
  p < 0.18 ? easeInOut(p / 0.18) : p > 0.72 ? 1 - easeInOut((p - 0.72) / 0.28) : 1;

const PEAK = 0.22; // how much bigger the number gets at its largest (22%)

/** Counts up once when scrolled into view. The number swells while it climbs
 *  and settles smoothly back to its normal size exactly as it reaches the final value. */
export default function CountUp({ value, duration = 2200 }: { value: string; duration?: number }) {
  const m = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const decimals = m ? (m[2].split(".")[1] ?? "").length : 0;
  const commas = m ? m[2].includes(",") : false;
  const [n, setN] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          setN(target * easeOutQuart(p));
          el.style.transform = `scale(${1 + PEAK * envelope(p)})`;
          if (p < 1) raf = requestAnimationFrame(tick);
          else {
            setN(target);
            el.style.transform = "scale(1)";
          }
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!m) return <>{value}</>;
  const text = n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: commas,
  });
  return (
    <span ref={ref} className="inline-block origin-left tabular-nums will-change-transform">
      {m[1]}
      {text}
      {m[3]}
    </span>
  );
}
