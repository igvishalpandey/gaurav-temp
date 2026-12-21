"use server";

import { createHash } from "node:crypto";
import { z } from "zod";
import { projects } from "@/data/projects";
import { deliverLead } from "./lead-delivery";
import { leadFields, leadIntents, type FieldName, type LeadState } from "./lead-fields";

const fields = ["name", "email", "phone", "option", "message"] as const;
const limitWindow = 60_000;
const recent = new Map<string, { start: number; attempts: number }>();
let nextCleanup = 0;

function reserveAttempt(email: string) {
  const now = Date.now();
  if (now >= nextCleanup) {
    for (const [key, item] of recent) if (now - item.start >= limitWindow) recent.delete(key);
    nextCleanup = now + limitWindow;
  }
  const current = recent.get(email);
  if (!current || now - current.start >= limitWindow) {
    if (!current && recent.size >= 10_000) return false;
    recent.set(email, { start: now, attempts: 1 });
    return true;
  }
  if (current.attempts >= 5) return false;
  current.attempts++;
  return true;
}

export async function submitLead(_previous: LeadState, data: FormData): Promise<LeadState> {
  if (data.get("website")) return { status: "success", detail: "Your request was received." };

  const intentResult = z.enum(leadIntents).safeParse(data.get("intent"));
  const nonce = z.uuid().safeParse(data.get("requestId"));
  const project = data.get("project");
  if (!intentResult.success || !nonce.success || (project && !projects.some(({ id }) => id === project))) {
    return { status: "error", detail: "Refresh the page and try again." };
  }

  const intent = intentResult.data;
  const config = leadFields[intent];
  const schema = z.object({
    name: z.string().trim().min(1, "Enter your name.").max(120, "Use 120 characters or fewer."),
    email: z.string().trim().max(254, "Use 254 characters or fewer.").pipe(z.email("Enter a valid email address.")).transform((value) => value.toLowerCase()),
    phone: z.string().trim().max(40, "Use 40 characters or fewer.").refine((value) => {
      if (!value) return !config.phoneRequired;
      return /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15;
    }, "Enter a valid phone number."),
    option: z.string().refine((value) => value ? config.options.some((option) => option.value === value) : !config.optionRequired, `Select a valid ${config.option.toLowerCase()}.`),
    message: z.string().trim().min(config.messageRequired ? 1 : 0, "Add a few details about your enquiry.").max(3000, "Use 3,000 characters or fewer."),
  });
  const parsed = schema.safeParse(Object.fromEntries(fields.map((field) => [field, data.get(field) ?? ""])));
  if (!parsed.success) {
    const errors: Partial<Record<FieldName, string>> = {};
    for (const field of fields) errors[field] = parsed.error.flatten().fieldErrors[field]?.[0];
    return { status: "error", detail: "Check the fields below and try again.", errors };
  }

  const emailHash = createHash("sha256").update(parsed.data.email).digest("hex");
  if (!reserveAttempt(emailHash)) return { status: "error", detail: "Too many attempts. Try again in a minute." };

  try {
    const lead = { ...parsed.data, intent, ...(typeof project === "string" && project ? { project } : {}) };
    const id = createHash("sha256").update(nonce.data).update(JSON.stringify(lead)).digest("hex");
    const outcome = await deliverLead(id, lead);
    return {
      status: "success",
      detail: outcome === "preview" ? "Saved in this local preview." : "Your request was received. We’ll follow up by email.",
    };
  } catch {
    return { status: "error", detail: "We couldn’t send your request. Your details are still here so you can try again." };
  }
}
