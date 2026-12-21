import { notFound } from "next/navigation";
import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { LeadForm } from "@/components/lead-form";
import { products, tiers } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return pageMetadata(product.name, product.description, `/products/${slug}/`);
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = products.filter((item) => item.slug !== slug && item.category === product.category).slice(0, 3);
  return <>
    <PageIntro parent={{ label: "Products", href: "/products/" }} label={product.category} title={product.name} actions={<><Action href="#consultation">Request a consultation</Action><Action href="/products/#catalog" secondary>All products</Action></>}>{product.description}</PageIntro>
    <section className="section"><div className="shell"><SectionHeading title="What’s included" />
      <ul className="card-grid">{product.features.map((feature) => <li className="content-card" key={feature}><h3>{feature}</h3></li>)}</ul>
    </div></section>
    <section className="section tint"><div className="shell">
      <SectionHeading title="How we get started">We review your requirements and agree on what a useful first release should cover.</SectionHeading>
      <ol className="process-grid three"><li><span>01</span><h3>Review</h3><p>Understand your current workflow and priorities.</p></li><li><span>02</span><h3>Set up</h3><p>Agree the scope and configure the parts your team needs.</p></li><li><span>03</span><h3>Refine</h3><p>Review with your team and plan ongoing support.</p></li></ol>
    </div></section>
    {slug === "growth" && <section className="section"><div className="shell"><SectionHeading title="Choose a level of support" /><div className="card-grid">{Object.entries(tiers).map(([tier, items]) => <article className="content-card" key={tier}><h3>{tier}</h3><ul className="plain-list">{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></div></section>}
    <section className="section"><div className="shell"><SectionHeading title="Related products" /><div className="card-grid">{related.map((item) => <article className="content-card" key={item.slug}><h3>{item.name}</h3><p>{item.description}</p><TextLink href={`/products/${item.slug}/`}>Explore {item.name}</TextLink></article>)}</div></div></section>
    <section id="consultation" className="section contact-section"><div className="shell contact-grid"><SectionHeading label="Product enquiry" title={`Talk to us about ${product.name}`}>Tell us what you need the product to do for your business.</SectionHeading><LeadForm intent="product" initialOption={slug} /></div></section>
  </>;
}
