"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { submitLead } from "@/lib/lead-action";
import { leadFields, type FieldName, type LeadIntent } from "@/lib/lead-fields";

export function LeadForm({ intent, initialOption = "", serviceOptions }: {
  intent: LeadIntent;
  initialOption?: string;
  serviceOptions?: { value: string; label: string }[];
}) {
  const config = leadFields[intent];
  const options = intent === "service" && serviceOptions ? serviceOptions : config.options;
  const uid = useId();
  const [state, action, pending] = useActionState(submitLead, { status: "idle" });
  const [values, setValues] = useState({ name: "", email: "", phone: "", option: initialOption, message: "" });
  const requestId = useRef("");
  const status = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
  }, [state]);

  if (state.status === "success") return <div className="form-panel form-success"><p ref={status} tabIndex={-1} role="status"><strong>{state.detail}</strong></p></div>;

  const errors = state.status === "error" ? state.errors : undefined;

  function attributes(name: FieldName) {
    return {
      id: `${uid}-${name}`, name, value: values[name],
      "aria-invalid": Boolean(errors?.[name]),
      "aria-describedby": errors?.[name] ? `${uid}-${name}-error` : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setValues((previous) => ({ ...previous, [name]: event.target.value }));
      },
    };
  }

  const error = (name: FieldName) => errors?.[name] && <small className="form-error" id={`${uid}-${name}-error`}>{errors[name]}</small>;

  return <form className="form-panel" action={(data) => {
    requestId.current ||= crypto.randomUUID();
    data.set("requestId", requestId.current);
    action(data);
  }}>
    <input type="hidden" name="intent" value={intent} />
    <div className="honeypot" aria-hidden="true"><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
    {state.status === "error" && <p className="form-error" tabIndex={-1} ref={status} role="alert">{state.detail}</p>}
    <p className="form-note">Local test only. Use sample data. No request will be sent. <a href="/privacy/">Privacy</a></p>
    <div className="form-grid">
      <label>Full name *<input {...attributes("name")} autoComplete="name" maxLength={120} required />{error("name")}</label>
      <label>Email *<input {...attributes("email")} type="email" autoComplete="email" maxLength={254} required />{error("email")}</label>
      <label>Phone {config.phoneRequired && "*"}<input {...attributes("phone")} type="tel" autoComplete="tel" maxLength={40} required={config.phoneRequired} />{error("phone")}</label>
      <label>{config.option} {config.optionRequired && "*"}<select {...attributes("option")} required={config.optionRequired}>
        <option value="">Select an option</option>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>{error("option")}</label>
    </div>
    <label className="message-field">{config.message} {config.messageRequired && "*"}<textarea {...attributes("message")} rows={4} maxLength={3000} required={config.messageRequired} />{error("message")}</label>
    <button className="action" disabled={pending}>{pending ? "Checking…" : config.submit}<ArrowUpRight size={17} aria-hidden /></button>
  </form>;
}
