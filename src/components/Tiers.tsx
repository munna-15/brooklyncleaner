import Link from "next/link";
import { Check } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";

export default function Tiers() {
  return (
    <div className="grid gap-5 md:grid-cols-3 md:items-stretch">
      {s.tiers.map((t) => (
        <div key={t.name} className={`relative flex flex-col rounded-xl p-8 ${t.popular ? "bg-ink text-white md:-my-4 md:py-12" : "border border-ink/10 bg-white"}`}>
          {t.popular && <p className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink">Most booked</p>}
          <h3 className="font-display text-2xl font-light">{t.name}</h3>
          <p className="mt-3 font-display text-5xl font-light">{s.currency}{t.price}<span className={`ml-1 font-sans text-sm ${t.popular ? "text-white/60" : "text-ink/60"}`}>starting</span></p>
          <ul className="mt-8 flex-1 space-y-3 text-sm">{t.features.map((f) => <li key={f} className="flex gap-3"><Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent" />{f}</li>)}</ul>
          <Link href="#quote" className={`mt-10 ${t.popular ? "btn-primary" : "btn-dark"}`}>Book {t.name}</Link>
        </div>
      ))}
    </div>
  );
}
