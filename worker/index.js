// Rachel's Cleaning and Home Watch Services — quote form handler.
// Static assets are served by Cloudflare as before; only /api/* runs this Worker
// (see run_worker_first in wrangler.jsonc). POST /api/quote emails the lead via Resend.
//
// Env:
//   RESEND_API_KEY  (secret)  sending-only Resend key
//   LEAD_TO         (var)     recipient(s), comma separated
//   LEAD_FROM       (var)     verified Resend sender

const FIELD_ORDER = [
  "Customer name",
  "Phone",
  "Email",
  "Address",
  "Type of cleaning",
  "How often",
  "Preferred cleaning date",
  "Preferred time",
  "Approximate square footage",
  "Bedrooms",
  "Bathrooms",
  "Pets",
];
const REQUIRED = ["Customer name", "Phone", "Address", "Email", "Type of cleaning"];
const MAX_LEN = 500;

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function safeNext(value, origin) {
  const fallback = `${origin}/#quote-sent`;
  if (typeof value !== "string" || !value) return fallback;
  try {
    const u = new URL(value, origin);
    if (u.origin !== origin) return fallback;
    return `${u.origin}${u.pathname}#quote-sent`;
  } catch {
    return fallback;
  }
}

export function buildEmail(fields) {
  const rows = FIELD_ORDER.filter((k) => fields[k]).map((k) => [k, fields[k]]);
  const name = fields["Customer name"] || "Website visitor";
  const service = fields["Type of cleaning"] || "Quote";
  const subject = `New quote request - Rachel's Cleaning - ${service} - ${name}`.slice(0, 200);
  const text =
    "New quote request from rachelscleaningswfl.com\n\n" +
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    "\n\nReply to this email to answer the customer directly.\n";
  const html = `<!doctype html><html><body style="margin:0;padding:16px;background:#fdf2f7;font-family:Arial,Helvetica,sans-serif;color:#2b2b2b">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:10px;border:1px solid #f3c6dc;overflow:hidden">
<div style="background:#e0559a;color:#fff;padding:14px 18px;font-size:18px;font-weight:bold">New quote request</div>
<div style="padding:6px 18px 4px;font-size:13px;color:#666">From the website rachelscleaningswfl.com</div>
<table style="width:100%;border-collapse:collapse;font-size:15px;margin:6px 0 10px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:7px 18px;border-top:1px solid #f5e1ea;color:#777;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:7px 18px 7px 0;border-top:1px solid #f5e1ea;font-weight:bold">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<div style="padding:10px 18px 16px;font-size:13px;color:#666">Hit <b>Reply</b> to answer ${esc(name)} directly.</div>
</div>
<div style="max-width:560px;margin:8px auto 0;font-size:11px;color:#999;text-align:center">Rachel's Cleaning and Home Watch Services website quote form</div>
</body></html>`;
  return { subject, text, html };
}

export async function handleQuote(request, env) {
  const url = new URL(request.url);
  const origin = url.origin;
  if (request.method !== "POST") return Response.redirect(`${origin}/#quote`, 303);

  let form;
  try {
    form = await request.formData();
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const next = safeNext(form.get("_next"), origin);

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if ((form.get("_honey") || "").toString().trim()) return Response.redirect(next, 303);

  const fields = {};
  for (const k of FIELD_ORDER) {
    const v = form.get(k);
    if (typeof v === "string" && v.trim()) fields[k] = v.trim().slice(0, MAX_LEN);
  }
  const missing = REQUIRED.filter((k) => !fields[k]);
  if (missing.length) {
    return new Response(`Please go back and fill in: ${missing.join(", ")}`, {
      status: 400,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const customerEmail = fields["Email"];
  const validReplyTo = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(customerEmail);
  const { subject, text, html } = buildEmail(fields);

  const payload = {
    from: env.LEAD_FROM,
    to: String(env.LEAD_TO).split(",").map((s) => s.trim()).filter(Boolean),
    subject,
    text,
    html,
  };
  if (validReplyTo) payload.reply_to = customerEmail;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return new Response(
      "Sorry, your request could not be sent right now. Please call or text Rachel at (239) 345-0000.",
      { status: 502, headers: { "content-type": "text/plain; charset=utf-8" } },
    );
  }
  return Response.redirect(next, 303);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/quote" || url.pathname === "/api/quote/") return handleQuote(request, env);
    return env.ASSETS.fetch(request);
  },
};
