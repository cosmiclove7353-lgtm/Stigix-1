import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { FILE_TYPES, LIMITS, validate, type Enquiry } from "@/lib/enquiry";

/**
 * ENQUIRY_WEBHOOK_URL set        -> forwards the request as JSON (CRM, email service, automation tool).
 * ENQUIRY_MODE=sandbox, or dev   -> stores it in .data/enquiries on this machine. Nothing is sent.
 * Neither                        -> 503, and the form offers the customer an email instead.
 */
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 8;
};
const startsWith = (b: Uint8Array, sig: number[], at = 0) => sig.every((v, i) => b[at + i] === v);
const realType = (b: Uint8Array) =>
  startsWith(b, [0x89, 0x50, 0x4e, 0x47]) ? "image/png"
  : startsWith(b, [0xff, 0xd8, 0xff]) ? "image/jpeg"
  : startsWith(b, [0x52, 0x49, 0x46, 0x46]) && startsWith(b, [0x57, 0x45, 0x42, 0x50], 8) ? "image/webp"
  : startsWith(b, [0x25, 0x50, 0x44, 0x46]) ? "application/pdf" : "";
const no = (status: number, error: string, fields?: object) => Response.json({ ok: false, error, fields }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return no(403, "This form can only be sent from the STIGIX website.");
  if (Number(req.headers.get("content-length") ?? 0) > LIMITS.files * LIMITS.bytes + 100_000) return no(413, "The attached files are too large.");
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return no(429, "Too many requests. Wait a few minutes and try again.");

  let form: FormData;
  try { form = await req.formData(); } catch { return no(400, "The form could not be read."); }
  if (form.get("website")) return Response.json({ ok: true, ref: "SX-0", mode: "sandbox" }); // honeypot

  const text = (k: string, max = 200) => String(form.get(k) ?? "").slice(0, max);
  const e: Enquiry = { kind: text("kind", 40), name: text("name"), email: text("email"), phone: text("phone", 40), team: text("team"), message: text("message", LIMITS.text), summary: text("summary", 20_000) };
  const fields = validate(e);
  if (Object.keys(fields).length) return no(422, "Check the highlighted fields.", fields);

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > LIMITS.files) return no(422, `Attach up to ${LIMITS.files} files.`);
  const checked: { name: string; type: string; data: Buffer }[] = [];
  for (const f of files) {
    const data = Buffer.from(await f.arrayBuffer());
    const type = realType(data);
    if (data.length > LIMITS.bytes || !FILE_TYPES.includes(type)) return no(422, "Attach PNG, JPG, WebP or PDF files up to 5 MB each.");
    checked.push({ name: `${randomUUID()}.${type.split("/")[1].replace("jpeg", "jpg")}`, type, data });
  }

  const ref = `SX-${Date.now().toString(36).toUpperCase()}`;
  const record = { ref, receivedAt: new Date().toISOString(), ...e };
  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, {
        method: "POST", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({ ...record, files: checked.map((f) => ({ name: f.name, type: f.type, base64: f.data.toString("base64") })) }),
      });
      if (!r.ok) throw new Error(String(r.status));
      return Response.json({ ok: true, ref, mode: "delivered" });
    } catch { return no(502, "The request could not be delivered. Send it by email instead."); }
  }
  if (process.env.ENQUIRY_MODE === "sandbox" || process.env.NODE_ENV === "development") {
    const dir = path.join(process.cwd(), ".data", "enquiries", ref);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "request.json"), JSON.stringify(record, null, 2));
    for (const f of checked) await writeFile(path.join(dir, f.name), f.data);
    return Response.json({ ok: true, ref, mode: "sandbox" });
  }
  return no(503, "Online requests are not connected yet. Send it by email instead.");
}
