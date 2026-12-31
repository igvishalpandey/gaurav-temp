"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { industryOptions } from "@/data/site";
import { productCategories, products } from "@/data/products";
import { LeadForm } from "./lead-form";

export function HomeLead({ review = false }: { review?: boolean }) {
  const [intent, setIntent] = useState<"consultation" | "quote">("consultation");
  return <div>
    <div className="filter-row form-filter" aria-label="Enquiry type">
      <button type="button" aria-pressed={intent === "consultation"} onClick={() => setIntent("consultation")}>Consultation</button>
      <button type="button" aria-pressed={intent === "quote"} onClick={() => setIntent("quote")}>Request a quote</button>
    </div>
    {review && intent === "consultation" && <p className="form-note">Proposed scheduling message · Send your request and our team will contact you to arrange a time.</p>}
    <LeadForm key={intent} intent={intent} />
  </div>;
}

export function ProductCatalog({ descriptions }: { descriptions: Record<string, string> }) {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState<typeof productCategories[number]>("Software");
  return <>
    <div className="filter-row category-tabs" aria-label="Product category">{productCategories.map((item) => (
      <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>
        {item === category && <motion.span aria-hidden className="tab-fill" layoutId="product-selection"
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }} />}
        {item}
      </button>
    ))}</div>
    <div className="card-grid catalog-grid">{products.filter((product) => product.category === category).map((product, index) => (
      <motion.div key={product.slug} initial={false}
        animate={reduced ? {} : { opacity: [.5, 1], y: [16, 0] }}
        transition={{ duration: .36, delay: index * .045 }}>
      <Link className="content-card catalog-card" href={`/products/${product.slug}/`}>
        <p className="eyebrow">{product.category}</p><h3>{product.name}</h3>{descriptions[product.slug] && <p>{descriptions[product.slug]}</p>}<ArrowUpRight size={20} aria-hidden />
      </Link>
      </motion.div>
    ))}</div>
    <nav className="jump-nav" aria-label="All product profiles">{products.map((product) => <Link key={product.slug} href={`/products/${product.slug}/`}>{product.name}</Link>)}</nav>
  </>;
}

export function TierPreview({ tiers }: { tiers: Record<string, string[]> }) {
  const [active, setActive] = useState<keyof typeof tiers>("Growth");
  return <div className="demo-panel">
    <p className="eyebrow">Example plan</p>
    <div className="filter-row">{(Object.keys(tiers) as (keyof typeof tiers)[]).map((tier) => (
      <button type="button" key={tier} aria-pressed={active === tier} onClick={() => setActive(tier)}>{tier}</button>
    ))}</div>
    <ul className="check-list">{tiers[active].map((item) => <li key={item}><Check size={17} aria-hidden />{item}</li>)}</ul>
  </div>;
}

export function IndustrySelector() {
  const [selected, setSelected] = useState(industryOptions[0]);
  return <>
    <div className="filter-row" aria-label="Industries">{industryOptions.map((option) => (
      <button key={option.value} type="button" aria-pressed={selected.value === option.value} onClick={() => setSelected(option)}>{option.label}</button>
    ))}</div>
    <div className="content-card industry-detail" aria-live="polite"><div><h3>{selected.label}</h3><p>{selected.text}</p></div>
      <ul className="check-list">{selected.tasks.map((task) => <li key={task}><Check size={17} aria-hidden />{task}</li>)}</ul>
    </div>
  </>;
}
