import type { FieldName, LeadIntent } from "./lead-fields";

type Lead = Record<FieldName, string> & { intent: LeadIntent };

// Both site modes use this in-memory test receiver. No webhook or filesystem access.
export async function deliverLead(_id: string, _lead: Lead) {
  return "preview" as const;
}
