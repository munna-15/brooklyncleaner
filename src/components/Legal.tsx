import type { ReactNode } from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import PageHero from "./PageHero";
import CtaBand from "./CtaBand";
import { siteConfig as s } from "@/config/siteConfig";

export default function Legal({ title, children }: { title: string; children: ReactNode }) {
  const updated = new Date().toLocaleDateString("en", { month: "long", year: "numeric" });
  return (
    <main>
      <PageHero eyebrow="Legal" title={title} sub={`${s.businessName} · Last updated ${updated}`} />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_.45fr] lg:gap-16">
          <div className="max-w-3xl space-y-5 leading-relaxed text-ink/80 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-light [&_h2]:text-ink">
            {children}
          </div>
          <aside className="h-fit space-y-5 lg:sticky lg:top-32">
            <div className="rounded-3xl border border-ink/10 bg-white p-7">
              <h2 className="font-display text-2xl font-light">Questions?</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-brand" />
                  <a href={`mailto:${s.email}`} className="break-all">{s.email}</a>
                </li>
                <li className="flex gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0 text-brand" />
                  <a href={`tel:${s.phoneHref}`}>{s.phone}</a>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl bg-soft p-7 text-sm">
              <p className="font-semibold">Related</p>
              <div className="mt-3 flex flex-col gap-2 text-ink/70">
                <Link href="#faq" className="hover:text-ink">Privacy policy</Link>
                <Link href="#faq" className="hover:text-ink">Terms of service</Link>
                <Link href="#faq" className="hover:text-ink">FAQ</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand soft />
    </main>
  );
}
