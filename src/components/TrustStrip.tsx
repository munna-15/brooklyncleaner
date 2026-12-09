import { Star, ShieldCheck, Users, Clock } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";

/** Slim proof card that overlaps the bottom of an inner-page hero (same motif as the home page). */
export default function TrustStrip() {
  const items = [
    [Star, `${s.rating.score}/5`, `${s.rating.count} reviews`],
    [ShieldCheck, "Bonded & insured", "Certificate on request"],
    [Users, "Vetted team", "Five-step checks"],
    [Clock, "24-hour guarantee", "Free re-clean"],
  ] as const;
  return (
    <div className="wrap relative z-10 -mt-8 md:-mt-10">
      <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_30px_80px_-40px_rgba(10,27,42,.5)] lg:grid-cols-4">
        {items.map(([I, h, sub], n) => (
          <li
            key={h}
            className={`flex items-center gap-3 p-4 md:p-5 ${n % 2 ? "border-l border-ink/10" : ""} ${n > 1 ? "border-t border-ink/10 lg:border-t-0" : ""} ${n > 0 ? "lg:border-l lg:border-ink/10" : ""}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
              <I size={18} />
            </span>
            <span className="min-w-0">
              <b className="block text-sm leading-tight md:text-base">{h}</b>
              <span className="block text-xs text-ink/60">{sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
