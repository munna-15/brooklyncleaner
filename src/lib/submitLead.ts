/** Sends a form to /api/lead. Resolves true when the server accepted it. */
export async function submitLead(kind: "quote" | "booking" | "contact", data: Record<string, string | number | string[] | boolean>): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, data }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
