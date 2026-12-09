"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Leaf,
  Loader2,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { siteConfig as s, type Frequency } from "@/config/siteConfig";
import { icons } from "@/components/icons";
import { submitLead } from "@/lib/submitLead";

type F = {
  service: number;
  property: string;
  beds: number;
  baths: number;
  freq: Frequency;
  addons: string[];
  access: string;
  pets: string;
  notes: string;
  date: string;
  slot: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  zip: string;
  source: string;
  consent: boolean;
};
type Errs = Partial<Record<keyof F, string>>;

const properties = [
  "Apartment / flat",
  "House",
  "Townhouse",
  "Office / commercial",
  "Rental / Airbnb",
];
const freqs: [Frequency, string][] = [
  ["oneTime", "One-time"],
  ["weekly", "Weekly"],
  ["biWeekly", "Every 2 weeks"],
];
const accessOpts = [
  "I will be home",
  "Key or lockbox",
  "Door code or concierge",
];
const petOpts = ["No pets", "Dog", "Cat", "Other pets"];
const slots: [string, string, string][] = [
  ["morning", "Morning", "8am to 12pm"],
  ["afternoon", "Afternoon", "12pm to 4pm"],
  ["evening", "Evening", "4pm to 7pm"],
];
const sources = [
  "Google search",
  "Friend or family",
  "Social media",
  "Property manager",
  "Other",
];
const steps: [string, string, string][] = [
  [
    "Service",
    "Tell us about your space",
    "Choose the clean you need and the size of your home.",
  ],
  ["Extras", "Make it yours", "Add extras and tell us how to get in."],
  [
    "Schedule",
    "Choose your day",
    "Pick a date and an arrival window that suits you.",
  ],
  [
    "Details",
    "Where should we come?",
    "Last step. Your estimate is free and you pay nothing now.",
  ],
];

const css = `@keyframes stepIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`;
const iso = (d: Date) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
const empty: F = {
  service: 0,
  property: properties[0],
  beds: 2,
  baths: 1,
  freq: "oneTime",
  addons: [],
  access: accessOpts[0],
  pets: petOpts[0],
  notes: "",
  date: "",
  slot: "",
  name: "",
  email: "",
  phone: "",
  address: "",
  zip: "",
  source: sources[0],
  consent: false,
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";
const choice = (on: boolean) =>
  `relative rounded-xl border p-4 transition duration-200 ${focusRing} ${on ? "border-ink bg-soft shadow-[0_10px_28px_-14px_rgba(0,0,0,0.35)] ring-1 ring-ink" : "border-ink/15 bg-white hover:border-ink/40"}`;

/* ---------- pricing ---------- */
function quote(f: F) {
  const svc = s.services[f.service];
  const bedN = Math.max(0, f.beds - 1),
    bathN = Math.max(0, f.baths - 1);
  const lines: [string, number][] = [[svc.title, svc.from]];
  if (bedN)
    lines.push([
      `${bedN} extra bedroom${bedN > 1 ? "s" : ""}`,
      bedN * s.pricing.perBedroom,
    ]);
  if (bathN)
    lines.push([
      `${bathN} extra bathroom${bathN > 1 ? "s" : ""}`,
      bathN * s.pricing.perBathroom,
    ]);
  f.addons.forEach((n) =>
    lines.push([n, s.addOns.find((a) => a.name === n)?.price ?? 0]),
  );
  const raw = lines.reduce((t, l) => t + l[1], 0);
  const disc = s.pricing.frequencyDiscount[f.freq];
  const price = Math.round(raw * (1 - disc));
  return { lines, disc, price, saving: raw - price };
}
const prettyDate = (d: string) =>
  d
    ? new Date(d + "T12:00:00").toLocaleDateString("en", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "";

function useCountUp(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(target);
      from.current = target;
      return;
    }
    const a = from.current,
      start = performance.now(),
      dur = 450;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const val = Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3)));
      setV(val);
      from.current = val;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

/* ---------- small building blocks ---------- */
const Tick = ({ on }: { on: boolean }) => (
  <span
    aria-hidden
    className={`absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-ink text-white transition duration-200 ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
  >
    <Check size={12} strokeWidth={3} />
  </span>
);

const ErrText = ({ k, msg }: { k: string; msg?: string }) =>
  msg ? (
    <p id={`e-${k}`} role="alert" className="mt-1.5 text-sm text-red-600">
      {msg}
    </p>
  ) : null;

const Field = ({
  k,
  label,
  error,
  hint,
  children,
}: {
  k: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) => (
  <div>
    <label htmlFor={`f-${k}`} className="text-sm font-semibold">
      {label}
    </label>
    {hint && <p className="mt-0.5 text-sm text-ink/60">{hint}</p>}
    <div className="mt-1.5">{children}</div>
    <ErrText k={k} msg={error} />
  </div>
);

const Group = ({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) => (
  <div>
    <p className="font-semibold">{title}</p>
    {hint && <p className="mt-0.5 text-sm text-ink/60">{hint}</p>}
    <div className="mt-3">{children}</div>
  </div>
);

const Pills = ({
  options,
  value,
  onPick,
  label,
}: {
  options: [string, string][];
  value: string;
  onPick: (v: string) => void;
  label: string;
}) => (
  <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
    {options.map(([k, l]) => (
      <button
        type="button"
        role="radio"
        aria-checked={value === k}
        key={k}
        onClick={() => onPick(k)}
        className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition duration-200 ${focusRing} ${value === k ? "border-ink bg-ink text-white shadow-md" : "border-ink/15 bg-white text-ink hover:border-ink/40"}`}
      >
        {l}
      </button>
    ))}
  </div>
);

const Counter = ({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) => {
  const btn = `grid h-10 w-10 place-items-center rounded-full bg-soft transition hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30 ${focusRing}`;
  return (
    <div className="flex items-center justify-between rounded-xl border border-ink/15 bg-white p-2 pl-4">
      <span className="font-semibold">{label}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={btn}
        >
          <Minus size={16} />
        </button>
        <span
          className="w-9 text-center text-lg font-semibold tabular-nums"
          aria-live="polite"
        >
          {value}
        </span>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className={btn}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
};

/* ---------- summary / quote panel ---------- */
function Summary({
  f,
  step,
  onEdit,
}: {
  f: F;
  step?: number;
  onEdit?: (n: number) => void;
}) {
  const q = quote(f);
  const shown = useCountUp(q.price);
  const slot = slots.find((x) => x[0] === f.slot);
  const rows: [string, string, number][] = [
    ["Home", `${f.property}, ${f.beds} bed, ${f.baths} bath`, 0],
    ["Frequency", freqs.find((x) => x[0] === f.freq)![1], 0],
  ];
  if (f.date)
    rows.push([
      "When",
      `${prettyDate(f.date)}${slot ? `, ${slot[1].toLowerCase()}` : ""}`,
      2,
    ]);
  return (
    <aside className="relative overflow-hidden rounded-2xl bg-ink text-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.65)] lg:sticky lg:top-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
      />
      <div className="relative p-7 md:p-8">
        <h3 className="font-display text-2xl font-light">Your booking</h3>
        <dl className="mt-5 space-y-3 border-t border-white/15 pt-5 text-sm">
          {rows.map(([k, v, to]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="text-white/60">{k}</dt>
              <dd className="text-right font-medium">
                {v}
                {onEdit && step !== undefined && to < step && (
                  <button
                    type="button"
                    onClick={() => onEdit(to)}
                    className="ml-2 text-xs font-normal text-white/60 underline underline-offset-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Change
                  </button>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 border-t border-white/15 pt-5">
          <ul className="space-y-2 text-sm text-white/80">
            {q.lines.map(([n, p], i) => (
              <li key={`${n}-${i}`} className="flex justify-between gap-4">
                <span>{n}</span>
                <span className="tabular-nums">
                  {s.currency}
                  {p}
                </span>
              </li>
            ))}
            {q.disc > 0 && (
              <li className="flex justify-between gap-4 text-accent">
                <span>Recurring discount ({Math.round(q.disc * 100)}%)</span>
                <span className="tabular-nums">
                  -{s.currency}
                  {q.saving}
                </span>
              </li>
            )}
          </ul>
          <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
            <span className="text-sm text-white/60">Total estimate</span>
            <span
              aria-hidden
              className="font-display text-5xl font-light tabular-nums"
            >
              {s.currency}
              {shown}
            </span>
            <span className="sr-only" aria-live="polite">
              Total estimate {s.currency}
              {q.price}
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/60">
            An estimate based on your answers. We confirm the final price before
            your clean. You pay nothing now.
          </p>
        </div>

        <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-sm text-white/85">
          <li className="flex gap-3">
            <Clock size={16} className="mt-0.5 shrink-0 text-accent" />
            24-hour re-clean guarantee
          </li>
          <li className="flex gap-3">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" />
            Bonded, insured, background-checked
          </li>
          <li className="flex gap-3">
            <Leaf size={16} className="mt-0.5 shrink-0 text-accent" />
            Non-toxic, pet-safe products
          </li>
        </ul>
        <a
          href={`tel:${s.phoneHref}`}
          className="btn-outline-light mt-6 w-full"
        >
          <Phone size={16} />
          Prefer to talk? {s.phone}
        </a>
      </div>
    </aside>
  );
}

/* ---------- main ---------- */
export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<F>(empty);
  const [errs, setErrs] = useState<Errs>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headRef.current?.focus({ preventScroll: true });
    const r = cardRef.current?.getBoundingClientRect();
    if (r && r.top < 0)
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const up = <K extends keyof F>(k: K, v: F[K]) =>
    setF((p) => ({ ...p, [k]: v }));
  const text =
    (k: "name" | "email" | "phone" | "address" | "zip" | "notes") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      up(k, e.target.value);
  const toggle = (n: string) =>
    up(
      "addons",
      f.addons.includes(n) ? f.addons.filter((x) => x !== n) : [...f.addons, n],
    );
  const aria = (k: keyof F) => ({
    id: `f-${k}`,
    "aria-invalid": errs[k] ? true : undefined,
    "aria-describedby": errs[k] ? `e-${k}` : undefined,
  });
  const inputCls = (k: keyof F) =>
    `input font-normal ${errs[k] ? "!border-red-500" : ""}`;

  const now = new Date();
  const today = iso(now);
  const quickDays = [1, 2, 3, 4].map((n) => {
    const d = new Date(now);
    d.setDate(d.getDate() + n);
    return {
      v: iso(d),
      top:
        n === 1 ? "Tomorrow" : d.toLocaleDateString("en", { weekday: "short" }),
      day: d.getDate(),
      mon: d.toLocaleDateString("en", { month: "short" }),
    };
  });

  const validate = (): boolean => {
    const e: Errs = {};
    if (step === 2) {
      if (!f.date) e.date = "Choose a date.";
      else if (f.date < today) e.date = "Choose a date from today onwards.";
      if (!f.slot) e.slot = "Choose an arrival window.";
    }
    if (step === 3) {
      if (!f.name.trim()) e.name = "Enter your name.";
      if (!/^\S+@\S+\.\S+$/.test(f.email))
        e.email = "Enter a valid email address.";
      if (f.phone.replace(/\D/g, "").length < 7)
        e.phone = "Enter a valid phone number.";
      if (!f.address.trim()) e.address = "Enter the service address.";
      if (!f.zip.trim()) e.zip = "Enter your ZIP or postcode.";
      if (!f.consent)
        e.consent = "Please agree so we can contact you about this booking.";
    }
    setErrs(e);
    const order: (keyof F)[] = [
      "date",
      "slot",
      "name",
      "email",
      "phone",
      "zip",
      "address",
      "consent",
    ];
    const first = order.find((k) => e[k]);
    if (first)
      requestAnimationFrame(() =>
        document.getElementById(`f-${first}`)?.focus(),
      );
    return Object.keys(e).length === 0;
  };

  const next = async () => {
    if (busy || !validate()) return;
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    setBusy(true);
    setFailed(false);
    const { price } = quote(f);
    const slot = slots.find((x) => x[0] === f.slot);
    const ok = await submitLead("booking", {
      name: f.name,
      email: f.email,
      phone: f.phone,
      address: f.address,
      zip: f.zip,
      service: s.services[f.service].title,
      property: f.property,
      bedrooms: f.beds,
      bathrooms: f.baths,
      frequency: freqs.find((x) => x[0] === f.freq)![1],
      extras: f.addons,
      access: f.access,
      pets: f.pets,
      date: f.date,
      window: slot ? `${slot[1]} (${slot[2]})` : "",
      estimate: `${s.currency}${price}`,
      notes: f.notes,
      heardFrom: f.source,
    });
    setBusy(false);
    if (ok) setDone(true);
    else setFailed(true);
  };
  const goTo = (n: number) => {
    setErrs({});
    setStep(n);
  };

  /* ----- success ----- */
  if (done) {
    const { price } = quote(f);
    const slot = slots.find((x) => x[0] === f.slot);
    const next3: [string, string][] = [
      [
        "We review your request",
        `Within one business hour we email ${f.email}.`,
      ],
      [
        "We confirm the details",
        "You get your final price and a confirmed arrival window.",
      ],
      [
        "Your team arrives",
        "They arrive within your window and message you on the way.",
      ],
    ];
    return (
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <style>{css}</style>
        <div className="card rounded-2xl p-8 md:p-12 motion-safe:animate-[stepIn_.5s_ease-out]">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/20 ring-8 ring-accent/10">
            <CheckCircle2 className="text-ink" size={34} />
          </span>
          <h2
            ref={headRef}
            tabIndex={-1}
            className="mt-6 font-display text-4xl font-light outline-none md:text-5xl"
          >
            Request received, {f.name.split(" ")[0]}.
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/70">
            {s.services[f.service].title} on {prettyDate(f.date)} (
            {slot?.[1].toLowerCase()}). Your estimate is {s.currency}
            {price}.
          </p>
          <h3 className="mt-10 font-semibold">What happens next</h3>
          <ol className="mt-5 space-y-6">
            {next3.map(([t, d], i) => (
              <li key={t} className="relative flex gap-4">
                {i < next3.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-4 top-9 h-[calc(100%-0.5rem)] w-px bg-ink/15"
                  />
                )}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-ink/60">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 rounded-xl bg-soft p-4 text-sm text-ink/70">
            Need to change something? Call {s.phone} and mention your name and
            ZIP or postcode.
          </p>
        </div>
        <Summary f={f} />
      </div>
    );
  }

  const [, title, sub] = steps[step];
  const q = quote(f);
  const primary = (
    <button
      type="button"
      onClick={next}
      disabled={busy}
      className="btn-dark inline-flex min-w-44 items-center justify-center gap-2 disabled:opacity-60"
    >
      {busy ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          Sending...
        </>
      ) : step === 3 ? (
        "Request booking"
      ) : (
        "Continue"
      )}
    </button>
  );

  /* ----- form ----- */
  return (
    <div className="grid gap-10 pb-24 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:pb-0">
      <style>{css}</style>
      <div
        ref={cardRef}
        className="card scroll-mt-28 rounded-2xl p-6 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.35)] md:p-12"
      >
        <ol className="mb-10 flex items-center" aria-label="Booking steps">
          {steps.map(([n], i) => (
            <li
              key={n}
              aria-current={i === step ? "step" : undefined}
              className={`flex items-center ${i < 3 ? "flex-1" : ""}`}
            >
              <button
                type="button"
                disabled={i >= step}
                onClick={() => goTo(i)}
                aria-label={i < step ? `Go back to ${n}` : n}
                className={`flex items-center rounded-full ${focusRing} disabled:cursor-default`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold transition duration-300 ${i < step ? "bg-accent text-ink" : i === step ? "bg-ink text-white ring-4 ring-ink/10" : "bg-soft text-ink/50"}`}
                >
                  {i < step ? <Check size={16} strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={`ml-3 hidden text-sm font-semibold sm:block ${i === step ? "text-ink" : "text-ink/50"}`}
                >
                  {n}
                </span>
              </button>
              {i < 3 && (
                <span
                  aria-hidden
                  className="relative mx-3 h-px flex-1 bg-ink/15"
                >
                  <span
                    className="absolute inset-y-0 left-0 bg-ink transition-all duration-500"
                    style={{ width: i < step ? "100%" : "0%" }}
                  />
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mb-9">
          <p className="mb-2 text-sm text-ink/60 sm:hidden">
            Step {step + 1} of 4
          </p>
          <h2
            ref={headRef}
            tabIndex={-1}
            className="font-display text-3xl font-light outline-none md:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-2 text-ink/60">{sub}</p>
        </div>

        <div
          key={step}
          className="space-y-9 motion-safe:animate-[stepIn_.4s_ease-out]"
        >
          {step === 0 && (
            <>
              <Group title="What do you need cleaned?">
                <div className="grid gap-3 sm:grid-cols-2">
                  {s.services.map((v, i) => {
                    const I = icons[v.icon];
                    const on = f.service === i;
                    return (
                      <button
                        type="button"
                        key={v.title}
                        aria-pressed={on}
                        onClick={() => up("service", i)}
                        className={`flex items-start gap-3 text-left ${choice(on)}`}
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-brand shadow-sm ring-1 ring-ink/10">
                          <I size={20} />
                        </span>
                        <span className="pr-6">
                          <b className="block">{v.title}</b>
                          <span className="text-sm text-ink/60">
                            From {s.currency}
                            {v.from}
                          </span>
                        </span>
                        <Tick on={on} />
                      </button>
                    );
                  })}
                </div>
              </Group>
              <Group title="Property type">
                <Pills
                  label="Property type"
                  options={properties.map((p) => [p, p])}
                  value={f.property}
                  onPick={(v) => up("property", v)}
                />
              </Group>
              <div className="grid gap-3 sm:grid-cols-2">
                <Counter
                  label="Bedrooms"
                  value={f.beds}
                  min={1}
                  max={6}
                  onChange={(n) => up("beds", n)}
                />
                <Counter
                  label="Bathrooms"
                  value={f.baths}
                  min={1}
                  max={4}
                  onChange={(n) => up("baths", n)}
                />
              </div>
              <Group
                title="How often?"
                hint="Regular cleans cost less per visit."
              >
                <div
                  role="radiogroup"
                  aria-label="Frequency"
                  className="grid grid-cols-3 gap-2"
                >
                  {freqs.map(([k, l]) => {
                    const d = s.pricing.frequencyDiscount[k];
                    const on = f.freq === k;
                    return (
                      <button
                        type="button"
                        role="radio"
                        aria-checked={on}
                        key={k}
                        onClick={() => up("freq", k)}
                        className={`px-2 py-3.5 text-center ${choice(on)}`}
                      >
                        <b className="block text-sm">{l}</b>
                        <span
                          className={`text-xs ${d > 0 ? "font-semibold text-brand" : "text-ink/50"}`}
                        >
                          {d > 0
                            ? `Save ${Math.round(d * 100)}%`
                            : "Standard price"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Group>
            </>
          )}

          {step === 1 && (
            <>
              <Group
                title="Add any extras"
                hint="Optional. Prices are added to your estimate."
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {s.addOns.map((a) => {
                    const on = f.addons.includes(a.name);
                    return (
                      <label
                        key={a.name}
                        className={`flex cursor-pointer items-center justify-between gap-3 focus-within:ring-2 focus-within:ring-ink focus-within:ring-offset-2 ${choice(on)}`}
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            className="h-4 w-4 accent-[var(--brand)]"
                            checked={on}
                            onChange={() => toggle(a.name)}
                          />
                          {a.name}
                        </span>
                        <b className="text-sm">
                          +{s.currency}
                          {a.price}
                        </b>
                      </label>
                    );
                  })}
                </div>
              </Group>
              <Group title="How will we get in?">
                <Pills
                  label="Access"
                  options={accessOpts.map((a) => [a, a])}
                  value={f.access}
                  onPick={(v) => up("access", v)}
                />
              </Group>
              <Group title="Any pets at home?">
                <Pills
                  label="Pets"
                  options={petOpts.map((a) => [a, a])}
                  value={f.pets}
                  onPick={(v) => up("pets", v)}
                />
              </Group>
              <Field
                k="notes"
                label="Anything we should know?"
                hint="Parking, alarm codes, areas to focus on or avoid."
              >
                <textarea
                  id="f-notes"
                  className="input min-h-28 font-normal"
                  value={f.notes}
                  onChange={text("notes")}
                />
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <Group
                title="Preferred date"
                hint="Pick a day soon, or choose any date from the calendar."
              >
                <div className="grid grid-cols-4 gap-2 sm:max-w-md">
                  {quickDays.map((d) => {
                    const on = f.date === d.v;
                    return (
                      <button
                        type="button"
                        key={d.v}
                        aria-pressed={on}
                        onClick={() => up("date", d.v)}
                        className={`rounded-xl border px-1 py-3 text-center transition duration-200 ${focusRing} ${on ? "border-ink bg-ink text-white shadow-md" : "border-ink/15 bg-white hover:border-ink/40"}`}
                      >
                        <span
                          className={`block text-xs ${on ? "text-white/70" : "text-ink/60"}`}
                        >
                          {d.top}
                        </span>
                        <b className="block text-xl leading-tight">{d.day}</b>
                        <span
                          className={`block text-xs ${on ? "text-white/70" : "text-ink/60"}`}
                        >
                          {d.mon}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 max-w-xs">
                  <Field
                    k="date"
                    label="Or pick another date"
                    error={errs.date}
                  >
                    <input
                      type="date"
                      min={today}
                      className={inputCls("date")}
                      value={f.date}
                      onChange={(e) => up("date", e.target.value)}
                      {...aria("date")}
                    />
                  </Field>
                </div>
              </Group>
              <Group
                title="Arrival window"
                hint="Your team arrives within the window and messages you on the way."
              >
                <div className="grid gap-3 sm:grid-cols-3">
                  {slots.map(([k, l, t], i) => {
                    const on = f.slot === k;
                    return (
                      <button
                        type="button"
                        key={k}
                        id={i === 0 ? "f-slot" : undefined}
                        aria-pressed={on}
                        onClick={() => up("slot", k)}
                        className={`text-left ${choice(on)}`}
                      >
                        <b className="block">{l}</b>
                        <span className="text-sm text-ink/60">{t}</span>
                        <Tick on={on} />
                      </button>
                    );
                  })}
                </div>
                <ErrText k="slot" msg={errs.slot} />
              </Group>
              <p className="rounded-xl bg-soft p-4 text-sm leading-relaxed text-ink/70">
                Your first choice is not guaranteed until we confirm. If it is
                taken, we will offer the nearest alternative.
              </p>
            </>
          )}

          {step === 3 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field k="name" label="Full name" error={errs.name}>
                  <input
                    className={inputCls("name")}
                    autoComplete="name"
                    value={f.name}
                    onChange={text("name")}
                    {...aria("name")}
                  />
                </Field>
                <Field k="email" label="Email" error={errs.email}>
                  <input
                    type="email"
                    className={inputCls("email")}
                    autoComplete="email"
                    value={f.email}
                    onChange={text("email")}
                    {...aria("email")}
                  />
                </Field>
                <Field k="phone" label="Phone" error={errs.phone}>
                  <input
                    type="tel"
                    className={inputCls("phone")}
                    autoComplete="tel"
                    value={f.phone}
                    onChange={text("phone")}
                    {...aria("phone")}
                  />
                </Field>
                <Field k="zip" label="ZIP or postcode" error={errs.zip}>
                  <input
                    className={inputCls("zip")}
                    autoComplete="postal-code"
                    value={f.zip}
                    onChange={text("zip")}
                    {...aria("zip")}
                  />
                </Field>
              </div>
              <Field k="address" label="Service address" error={errs.address}>
                <input
                  className={inputCls("address")}
                  autoComplete="street-address"
                  value={f.address}
                  onChange={text("address")}
                  {...aria("address")}
                />
              </Field>
              <Group title="How did you hear about us?">
                <Pills
                  label="Source"
                  options={sources.map((x) => [x, x])}
                  value={f.source}
                  onPick={(v) => up("source", v)}
                />
              </Group>
              <div>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-soft p-4 text-sm leading-relaxed">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]"
                    checked={f.consent}
                    onChange={(e) => up("consent", e.target.checked)}
                    {...aria("consent")}
                  />
                  I agree to be contacted about this booking by email, phone or
                  text. We never share your details.
                </label>
                <ErrText k="consent" msg={errs.consent} />
              </div>
            </>
          )}
        </div>

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-ink/10 pt-6">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              className="btn-ghost"
            >
              Back
            </button>
          ) : (
            <span />
          )}
          <div className="hidden lg:block">{primary}</div>
        </div>
        {failed && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            Something went wrong. Please try again or call {s.phone}.
          </p>
        )}
      </div>

      <Summary f={f} step={step} onEdit={goTo} />

      {/* Mobile bar: price stays visible while the form scrolls */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-ink/10 bg-white/90 px-5 pt-3 backdrop-blur lg:hidden"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div>
          <p className="text-xs text-ink/60">Total estimate</p>
          <p className="font-display text-2xl font-light tabular-nums">
            {s.currency}
            {q.price}
          </p>
        </div>
        {primary}
      </div>
    </div>
  );
}
