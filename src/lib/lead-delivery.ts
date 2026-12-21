import { randomUUID } from "node:crypto";
import { mkdir, writeFile, link, unlink } from "node:fs/promises";
import { join } from "node:path";
import type { FieldName, LeadIntent } from "./lead-fields";

type Lead = Record<FieldName, string> & { intent: LeadIntent; project?: string };

export async function deliverLead(id: string, lead: Lead) {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    const url = new URL(webhook);
    if (url.protocol !== "https:" || !process.env.LEAD_WEBHOOK_TOKEN) throw new Error("Invalid lead webhook configuration");
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}`,
        "idempotency-key": id,
      },
      body: JSON.stringify({ id, ...lead }),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (!response.ok) throw new Error("Lead webhook rejected intake");
    return "delivered";
  }
  if (process.env.NODE_ENV !== "development" && process.env.LEAD_LOCAL_PREVIEW !== "1") {
    throw new Error("No lead delivery configured");
  }

  const directory = join(process.cwd(), ".local-leads");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const temp = join(directory, `.${randomUUID()}.tmp`);
  const target = join(directory, `${id}.json`);
  await writeFile(temp, JSON.stringify({ id, ...lead, receivedAt: new Date().toISOString() }), { flag: "wx", mode: 0o600 });
  try {
    await link(temp, target);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
  } finally {
    await unlink(temp);
  }
  return "preview";
}
