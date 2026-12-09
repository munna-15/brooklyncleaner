import { Plus } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
export default function Faq() {
  return (
    <div className="border-t border-ink/10">
      {siteConfig.faqs.map((f) => (
        <details key={f.q} className="group border-b border-ink/10 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{f.q}<Plus className="shrink-0 text-brand transition group-open:rotate-45" size={20} /></summary>
          <p className="mt-3 max-w-2xl text-ink/70">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
