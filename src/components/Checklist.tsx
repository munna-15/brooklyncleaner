"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
export default function Checklist() {
  const keys = Object.keys(siteConfig.checklist); const [k, setK] = useState(keys[0]);
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2 border-b border-ink/10 pb-5">
        {keys.map((x) => <button key={x} role="tab" aria-selected={x === k} onClick={() => setK(x)} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${x === k ? "bg-ink text-white" : "text-ink/70 hover:bg-soft"}`}>{x}</button>)}
      </div>
      <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
        {siteConfig.checklist[k].map((t) => <li key={t} className="flex items-start gap-3 border-b border-ink/10 py-4"><Check className="mt-0.5 shrink-0 text-accent" size={18} strokeWidth={3} /><span>{t}</span></li>)}
      </ul>
    </div>
  );
}
