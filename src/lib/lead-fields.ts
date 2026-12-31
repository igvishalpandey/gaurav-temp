import { industryOptions, serviceOptions } from "@/data/site";
import { products } from "@/data/products";

export const leadIntents = ["quote", "consultation", "service", "product", "ai"] as const;
export type LeadIntent = typeof leadIntents[number];

export const leadFields = {
  quote: { option: "Package", options: serviceOptions, optionRequired: false, phoneRequired: true, message: "Tell us about your project", messageRequired: false, submit: "Send quote request" },
  consultation: { option: "Service interest", options: serviceOptions, optionRequired: true, phoneRequired: false, message: "Tell us about your project", messageRequired: false, submit: "Request a consultation" },
  service: { option: "Service", options: serviceOptions, optionRequired: false, phoneRequired: false, message: "Tell us about your project", messageRequired: true, submit: "Send enquiry" },
  product: { option: "Product", options: products.map(({ slug, name }) => ({ value: slug, label: name })), optionRequired: false, phoneRequired: false, message: "Tell us about your business", messageRequired: true, submit: "Request a consultation" },
  ai: { option: "Industry", options: industryOptions, optionRequired: false, phoneRequired: false, message: "What would you like to automate?", messageRequired: true, submit: "Request an AI consultation" },
} satisfies Record<LeadIntent, {
  option: string; options: readonly { value: string; label: string }[]; optionRequired: boolean;
  phoneRequired: boolean; message: string; messageRequired: boolean; submit: string;
}>;

export type FieldName = "name" | "email" | "phone" | "option" | "message";
export type LeadState =
  | { status: "idle" }
  | { status: "error"; detail: string; errors?: Partial<Record<FieldName, string>> }
  | { status: "success"; outcome: "preview" | "bot" | "delivered"; detail: string };
