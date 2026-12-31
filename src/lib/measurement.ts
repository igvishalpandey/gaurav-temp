import type { LeadState } from "./lead-fields";

type EventName = "generate_lead" | "click_phone" | "click_email" | "click_whatsapp";

// Pure policy for a future approved integration. No SDK, storage or browser hooks.
export function measurementPolicy(emit: (event: EventName) => void) {
  const counted = new Set<string>();
  return {
    lead(state: LeadState, requestId: string) {
      if (state.status !== "success" || state.outcome !== "delivered" || !requestId || counted.has(requestId)) return;
      counted.add(requestId);
      emit("generate_lead");
    },
    contact(channel: "phone" | "email" | "whatsapp") {
      emit(`click_${channel}`);
    },
  };
}
