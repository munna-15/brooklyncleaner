import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";

/** Closing call-to-action card used at the end of inner pages. */
export default function CtaBand({
  title = "Ready for a space that feels untouched?",
  sub = "Get an instant estimate in 30 seconds. No obligation, no payment today.",
  soft = false,
}: {
  title?: string;
  sub?: string;
  soft?: boolean;
}) {
  return (
    <section className={`section ${soft ? "bg-soft" : ""}`}>
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-center text-white md:px-12 md:py-16">
          <span className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand/50 blur-3xl" aria-hidden />
          <span className="pointer-events-none absolute -bottom-32 -right-10 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-light leading-[1.05] tracking-tight md:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">{sub}</p>
          <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Link href="#quote" className="btn-primary">
              Book your clean
            </Link>
            <a href={`tel:${s.phoneHref}`} className="btn-outline-light">
              <Phone size={16} />
              {s.phone}
            </a>
          </div>
          <p className="mt-6 text-xs text-white/50">Free quote · No contract · 24-hour re-clean guarantee</p>
        </div>
      </div>
    </section>
  );
}
