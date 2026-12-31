import { privatePreview } from "@/lib/preview";
import { productDrafts, tiers } from "@/data/review";
import { notFound } from "next/navigation";
import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { LeadForm } from "@/components/lead-form";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return pageMetadata(product.name, productDrafts[slug]?.description ?? `Discuss ${product.name} and explore related ${product.category.toLowerCase()} options for your business.`, `/products/${slug}/`);
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const draft = productDrafts[slug];
  const related = products.filter((item) => item.slug !== slug && item.category === product.category).slice(0, 3);
  return <>
    <PageIntro parent={{ label: "Products", href: "/products/" }} label={product.name} title={product.name} actions={<><Action href="#consultation">Request a consultation</Action><Action href="/products/#catalog" secondary>All products</Action></>}>{draft?.description ?? `Request a consultation about ${product.name} and your business requirements.`}</PageIntro>
    {draft && <>
      <section className="section"><div className="shell"><SectionHeading title="Proposed capabilities" />
        <ul className="card-grid">{draft.benefits.map(benefit => <li className="content-card" key={benefit}>{benefit}</li>)}</ul>
      </div></section>
      <section className="section tint"><div className="shell split">
        <SectionHeading title="Draft questions and answers" />
        <div className="faq-list">{draft.faq.map(([question, answer]) => <details key={question}><summary>{question}?</summary><p>{answer}</p></details>)}</div>
      </div></section>
    </>}
    {privatePreview && slug === "growth" && <section className="section"><div className="shell"><SectionHeading title="Suggested plans" /><div className="card-grid">{Object.entries(tiers).map(([tier, items]) => <article className="content-card" key={tier}><h3>{tier}</h3><ul className="plain-list">{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></div></section>}
    <section className="section"><div className="shell"><SectionHeading title="Related products" /><div className="card-grid">{related.map((item) => <article className="content-card" key={item.slug}><h3>{item.name}</h3>{productDrafts[item.slug] && <p>{productDrafts[item.slug].description}</p>}<TextLink href={`/products/${item.slug}/`}>Explore {item.name}</TextLink></article>)}</div></div></section>
    <section id="consultation" className="section contact-section"><div className="shell contact-grid"><SectionHeading label="Product enquiry" title={`Talk to us about ${product.name}`}>Tell us what you need the product to do for your business.</SectionHeading><LeadForm intent="product" initialOption={slug} /></div></section>
  </>;
}
