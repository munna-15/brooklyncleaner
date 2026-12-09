import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Receives every form on the site (quote, booking, contact) and delivers it.
 * Configure ONE of these in the host's environment variables (see README):
 *   RESEND_API_KEY + LEAD_TO_EMAIL (+ LEAD_FROM_EMAIL)  -> emails the lead via Resend
 *   LEAD_WEBHOOK_URL                                    -> POSTs JSON (Zapier, Make, Google Sheets, CRM)
 * With neither set the lead is only logged on the server, which is fine for a demo.
 */
const text = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  if (text(body.company_site)) return NextResponse.json({ ok: true }); // honeypot: bots fill this in

  const kind = ["quote", "booking", "contact"].includes(text(body.kind, 20)) ? text(body.kind, 20) : "contact";
  const raw = (typeof body.data === "object" && body.data) || {};
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw).slice(0, 40)) {
    data[text(k, 40)] = Array.isArray(v) ? v.map((x) => text(x, 120)).join(", ") : text(v);
  }
  if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) {
    return NextResponse.json({ ok: false, error: "A valid email is required" }, { status: 400 });
  }

  const subject = `New ${kind} request from ${data.name || data.email}`;
  const lines = Object.entries(data).map(([k, v]) => `${k}: ${v}`);
  const payload = { kind, receivedAt: new Date().toISOString(), ...data };

  try {
    const webhook = process.env.LEAD_WEBHOOK_URL;
    const resend = process.env.RESEND_API_KEY;
    const to = process.env.LEAD_TO_EMAIL;
    if (webhook) {
      const r = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!r.ok) throw new Error(`Webhook ${r.status}`);
    }
    if (resend && to) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "Website <onboarding@resend.dev>",
          to: to.split(",").map((x) => x.trim()),
          reply_to: data.email,
          subject,
          text: lines.join("\n"),
        }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}`);
    }
    if (!webhook && !(resend && to)) console.log(`[lead:demo] ${subject}\n${lines.join("\n")}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[lead] delivery failed", err);
    return NextResponse.json({ ok: false, error: "Could not send. Please call us." }, { status: 502 });
  }
}
