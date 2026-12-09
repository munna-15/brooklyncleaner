"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import { submitLead } from "@/lib/submitLead";

type F = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  method: string;
  message: string;
  consent: boolean;
};
type Errs = Partial<Record<keyof F, string>>;
const topics = [
  "Get a quote",
  ...s.services.map((v) => v.title),
  "Something else",
];
const methods = ["Email", "Phone call", "Text message"];
const empty: F = {
  name: "",
  email: "",
  phone: "",
  topic: topics[0],
  method: methods[0],
  message: "",
  consent: false,
};

export default function ContactForm() {
  const [f, setF] = useState<F>(empty);
  const [errs, setErrs] = useState<Errs>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const up = <K extends keyof F>(k: K, v: F[K]) =>
    setF((p) => ({ ...p, [k]: v }));
  const on =
    (k: "name" | "email" | "phone" | "message") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      up(k, e.target.value);
  const Err = ({ k }: { k: keyof F }) =>
    errs[k] ? (
      <p role="alert" className="mt-1.5 text-sm text-red-600">
        {errs[k]}
      </p>
    ) : null;

  const submit = async () => {
    const e: Errs = {};
    if (!f.name.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email))
      e.email = "Enter a valid email address.";
    if (f.method !== "Email" && f.phone.replace(/\D/g, "").length < 7)
      e.phone = "Enter a phone number so we can reach you.";
    if (f.message.trim().length < 10)
      e.message = "Tell us a little more (at least a sentence).";
    if (!f.consent) e.consent = "Please agree so we can reply to you.";
    setErrs(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setFailed(false);
    const ok = await submitLead("contact", { name: f.name, email: f.email, phone: f.phone, topic: f.topic, preferredContact: f.method, message: f.message });
    setBusy(false);
    if (ok) setSent(true);
    else setFailed(true);
  };

  if (sent)
    return (
      <div className="card flex h-full flex-col justify-center p-8 md:p-12">
        <CheckCircle2 className="text-accent" size={44} />
        <h2 className="mt-5 font-display text-4xl font-light">
          Message sent, {f.name.split(" ")[0]}.
        </h2>
        <p className="mt-3 max-w-md text-ink/70">
          Thank you. A member of our team will reply by {f.method.toLowerCase()}{" "}
          within one business hour. Our hours are{" "}
          {s.hours[0].days.toLowerCase()}, {s.hours[0].time}.
        </p>
        <button
          type="button"
          onClick={() => {
            setF(empty);
            setSent(false);
          }}
          className="btn-ghost mt-8 self-start"
        >
          Send another message
        </button>
      </div>
    );

  return (
    <div className="card p-6 md:p-10">
      <h2 className="font-display text-3xl font-light md:text-4xl">
        Send us a message
      </h2>
      <p className="mt-2 text-ink/70">
        Questions, quotes or special requests. We reply within one business
        hour.
      </p>
      <div className="mt-8 space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold">
            Full name
            <input
              className="input mt-1.5 font-normal"
              autoComplete="name"
              value={f.name}
              onChange={on("name")}
            />
            <Err k="name" />
          </label>
          <label className="block text-sm font-semibold">
            Email
            <input
              type="email"
              className="input mt-1.5 font-normal"
              autoComplete="email"
              value={f.email}
              onChange={on("email")}
            />
            <Err k="email" />
          </label>
          <label className="block text-sm font-semibold">
            Phone{" "}
            <span className="font-normal text-ink/50">
              {f.method === "Email" ? "(optional)" : ""}
            </span>
            <input
              type="tel"
              className="input mt-1.5 font-normal"
              autoComplete="tel"
              value={f.phone}
              onChange={on("phone")}
            />
            <Err k="phone" />
          </label>
          <label className="block text-sm font-semibold">
            I am interested in
            <select
              className="input mt-1.5 font-normal"
              value={f.topic}
              onChange={(e) => up("topic", e.target.value)}
            >
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>
        <div>
          <p className="text-sm font-semibold">Best way to reach you</p>
          <div
            role="radiogroup"
            aria-label="Preferred contact method"
            className="mt-2 flex flex-wrap gap-2"
          >
            {methods.map((m) => (
              <button
                type="button"
                role="radio"
                aria-checked={f.method === m}
                key={m}
                onClick={() => up("method", m)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${f.method === m ? "bg-ink text-white" : "bg-soft hover:bg-soft/70"}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <label className="block text-sm font-semibold">
          Your message
          <textarea
            className="input mt-1.5 min-h-36 font-normal"
            placeholder="Tell us about your space, timing and anything we should know."
            value={f.message}
            onChange={on("message")}
          />
          <Err k="message" />
        </label>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 accent-[var(--brand)]"
              checked={f.consent}
              onChange={(e) => up("consent", e.target.checked)}
            />
            I agree to be contacted about this enquiry. We never share your
            details.
          </label>
          <Err k="consent" />
        </div>
        <button
          type="button"
          onClick={submit}
          disabled={busy}
          className="btn-dark w-full disabled:opacity-60 sm:w-auto"
        >
          {busy ? "Sending..." : "Send message"}
        </button>
        {failed && (
          <p role="alert" className="text-sm text-red-600">
            Something went wrong. Please try again or call {s.phone}.
          </p>
        )}
      </div>
    </div>
  );
}
