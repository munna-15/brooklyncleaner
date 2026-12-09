import { Star } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";

export default function Reviews({ soft = true }: { soft?: boolean }) {
  return (
    <section className={`section ${soft ? "bg-soft" : ""}`}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 className="h2 max-w-2xl">What our clients say.</h2>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {s.reviews.map((r, i) => (
            <figure
              key={r.name}
              className={`flex flex-col rounded-3xl p-7 md:p-8 ${i === 0 ? "bg-ink text-white shadow-layered" : "border border-ink/10 bg-white"}`}
            >
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: r.rating }).map((_, n) => (
                  <Star key={n} size={16} fill="currentColor" />
                ))}
              </div>
              <blockquote className={`mt-5 flex-1 text-lg leading-relaxed ${i === 0 ? "text-white/90" : "text-ink/80"}`}>
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <span className={`grid h-11 w-11 place-items-center rounded-full font-display text-lg ${i === 0 ? "bg-accent text-ink" : "bg-brand/10 text-brand"}`}>
                  {r.name[0]}
                </span>
                <span className="text-sm">
                  <b className="block">{r.name}</b>
                  <span className={i === 0 ? "text-white/60" : "text-ink/60"}>
                    {r.location} · {r.service}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
