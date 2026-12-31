import { test } from "node:test";
import assert from "node:assert/strict";
import { measurementPolicy } from "../src/lib/measurement.ts";

test("count confirmed intake once and exclude simulated and rejected outcomes", () => {
  const events = [];
  const policy = measurementPolicy((...args) => events.push(args));
  for (const state of [{status:"idle"}, {status:"error"}, {status:"success", outcome:"preview"}, {status:"success", outcome:"bot"}]) {
    policy.lead(state, "sample");
  }
  assert.deepEqual(events, []);
  const accepted = { status: "success", outcome: "delivered", detail: "private response" };
  for (const id of ["", "first", "first", "second"]) policy.lead(accepted, id);
  assert.deepEqual(events, [["generate_lead"], ["generate_lead"]]);
});

test("contact events receive only a channel name", () => {
  const events = [];
  const policy = measurementPolicy((...args) => events.push(args));
  for (const channel of ["phone", "email", "whatsapp"]) policy.contact(channel);
  assert.deepEqual(events, [["click_phone"], ["click_email"], ["click_whatsapp"]]);
});
