"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import { icons } from "./icons";
import Placeholder from "./Placeholder";

const SHOW = 4; // the four flagship services; the full list lives on /services
const EASE = "cubic-bezier(.22,.8,.24,1)";

/** Home services: four expanding panels. One is open, three are slim.
 *  Desktop: panels sit side by side and the hovered one widens (columns animate).
 *  Mobile: panels stack and the tapped one grows taller (rows animate).
 *  Only the grid track sizes animate; the text inside has a fixed width and just fades,
 *  so nothing reflows mid-animation and it stays smooth. */
export default function ServiceShowcase() {
  const list = s.services.slice(0, SHOW);
  const [active, setActive] = useState(0);
  const tracks = list.map((_, i) => (i === active ? "5fr" : "1fr")).join(" ");

  return (
    <div
      className="grid h-[660px] gap-3 lg:h-[600px] lg:gap-4 grid-rows-[var(--t)] lg:grid-rows-1 lg:grid-cols-[var(--t)]"
      style={{
        ["--t" as string]: tracks,
        transition: `grid-template-rows .8s ${EASE}, grid-template-columns .8s ${EASE}`,
      }}
    >
      {list.map((v, i) => {
        const on = i === active;
        const I = icons[v.icon];
        return (
          <article
            key={v.title}
            tabIndex={0}
            aria-expanded={on}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className="group relative isolate min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_30px_70px_-35px_rgba(0,0,0,.7)] outline-none [contain:layout_paint] focus-visible:ring-2 focus-visible:ring-accent lg:rounded-[2rem]"
          >
            <Placeholder
              file={`service-${i + 1}`}
              name={v.title}
              size="1200x900px"
              ratio=""
              className={`!absolute inset-0 -z-10 !h-full !rounded-none will-change-transform transition-transform duration-[1200ms] ease-out ${on ? "scale-100" : "scale-110"}`}
            />
            <div
              className={`absolute inset-0 -z-10 transition-colors duration-700 ${on ? "bg-gradient-to-t from-ink/90 via-ink/15 to-ink/5" : "bg-ink/55 group-hover:bg-ink/40"}`}
              aria-hidden
            />

            {/* Slim state: number + vertical title (desktop) or one row (mobile) */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${on ? "pointer-events-none opacity-0" : "opacity-100 delay-200"}`}>
              <div className="flex h-full items-center gap-3 px-5 lg:hidden">
                <span className="font-display text-sm tracking-[.18em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 truncate font-display text-xl font-light">{v.title}</span>
                <ArrowUpRight size={18} className="shrink-0 text-white/70" />
              </div>
              <div className="hidden h-full flex-col items-center justify-between py-7 lg:flex">
                <span className="font-display text-sm tracking-[.18em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl font-light [text-orientation:mixed] [writing-mode:vertical-rl] rotate-180">{v.title}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 backdrop-blur-md">
                  <I size={18} />
                </span>
              </div>
            </div>

            {/* Open state: fixed-width content, fades in once the panel has room */}
            <div
              className={`absolute bottom-0 left-0 w-full p-5 transition duration-500 lg:w-[500px] lg:p-8 ${on ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-3 opacity-0"}`}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-ink">
                  <I size={22} />
                </span>
                <span className="font-display text-sm tracking-[.18em] text-white/70">
                  {String(i + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-light leading-tight lg:text-4xl">{v.title}</h3>
              <p className="mt-2 max-w-md text-white/80">{v.blurb}</p>
              <ul className="mt-5 hidden space-y-2 text-sm text-white/85 lg:block">
                {v.includes?.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between gap-4 lg:mt-6">
                <p className="text-sm text-white/75">
                  From <b className="font-display text-2xl font-light text-white lg:text-3xl">{s.currency}{v.from}</b>
                </p>
                <Link href="#quote" tabIndex={on ? 0 : -1} className="btn-primary !px-5 lg:!px-6">
                  Book now
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
