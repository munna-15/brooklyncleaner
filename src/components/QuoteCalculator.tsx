"use client";
import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { siteConfig, type CleanType, type Frequency } from "@/config/siteConfig";
import { submitLead } from "@/lib/submitLead";

const { pricing: P, currency: C } = siteConfig;
function Opts<T extends string>({ o, v, set }: { o: [T, string][]; v: T; set: (x: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2">{o.map(([k, l]) => <button type="button" key={k} onClick={() => set(k)} aria-pressed={v === k}
      className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${v === k ? "bg-ink text-white" : "bg-soft hover:bg-soft/70 text-ink"}`}>{l}</button>)}</div>
  );
}

export default function QuoteCalculator() {
  const [beds, setBeds] = useState(2); const [baths, setBaths] = useState(1);
  const [freq, setFreq] = useState<Frequency>("oneTime"); const [type, setType] = useState<CleanType>("standard");
  const [email, setEmail] = useState(""); const [name, setName] = useState(""); const [sent, setSent] = useState(false); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const price = useMemo(() => Math.round((P.base[type] + (beds - 1) * P.perBedroom + (baths - 1) * P.perBathroom) * (1 - P.frequencyDiscount[freq])), [beds, baths, freq, type]);
  const submit = async () => {
    if (!name.trim()) return setErr("Enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
    setErr(""); setBusy(true);
    const ok = await submitLead("quote", { name, email, bedrooms: beds, bathrooms: baths, frequency: freq, cleaningType: type, estimate: `${C}${price}` });
    setBusy(false);
    if (ok) setSent(true); else setErr("Something went wrong. Please try again or call us.");
  };
  return (
    <div className="card p-6 shadow-layered md:p-8">
      <h3 className="font-display text-2xl font-medium">Your instant estimate</h3>
      <div className="mt-5 space-y-4">
        <div><p className="mb-2 text-sm font-medium">Bedrooms</p><Opts o={[["1","1"],["2","2"],["3","3"],["4","4"],["5","5+"]]} v={String(beds)} set={(x) => setBeds(+x)} /></div>
        <div><p className="mb-2 text-sm font-medium">Bathrooms</p><Opts o={[["1","1"],["2","2"],["3","3"],["4","4+"]]} v={String(baths)} set={(x) => setBaths(+x)} /></div>
        <div><p className="mb-2 text-sm font-medium">Frequency</p><Opts<Frequency> o={[["oneTime","One-Time"],["weekly","Weekly"],["biWeekly","Bi-Weekly"]]} v={freq} set={setFreq} /></div>
        <div><p className="mb-2 text-sm font-medium">Cleaning type</p><Opts<CleanType> o={[["standard","Standard"],["deep","Deep"],["moveOut","Move-Out"]]} v={type} set={setType} /></div>
      </div>
      <div className="my-5 flex items-end justify-between rounded-lg bg-ink p-5 text-white">
        <div><p className="text-sm text-white/70">Estimated price</p><p className="font-display text-4xl font-light" aria-live="polite">{C}{price}</p></div>
        {P.frequencyDiscount[freq] > 0 && <p className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink">{Math.round(P.frequencyDiscount[freq] * 100)}% recurring discount</p>}
      </div>
      {sent ? (
        <p className="flex items-center gap-2 rounded-xl bg-soft p-4 font-medium"><CheckCircle2 className="text-brand" /> Thanks {name}. We will confirm your {C}{price} quote by email.</p>
      ) : (
        <div className="space-y-3">
          <input className="input" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Name" />
          <input className="input" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
          {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
          <button type="button" onClick={submit} disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Sending..." : "Send my quote"}</button>
        </div>
      )}
    </div>
  );
}
