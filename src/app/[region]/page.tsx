import { notFound } from "next/navigation";
import { Action, PageIntro, SectionHeading } from "@/components/shell";
import { regions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const regionKeys = Object.keys(regions) as (keyof typeof regions)[];
function getRegion(segment: string) {
  const region = regionKeys.find((key) => key === segment);
  if (!region) notFound();
  return regions[region];
}

export function generateStaticParams() { return regionKeys.map((region) => ({ region })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const record = getRegion(region);
  return pageMetadata(record.title, record.intro, `/${region}/`);
}

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const record = getRegion(region);
  return <>
    <PageIntro label={record.label} title={record.title} actions={<><Action href="/services/#enquiry">Discuss a project</Action><Action href="/services/#grow" secondary>Digital marketing</Action></>}>{record.intro}</PageIntro>
    <section className="section"><div className="shell"><SectionHeading title="Where we can help" /><ul className="card-grid">{record.focus.map((item) => <li className="content-card" key={item}><h3>{item}</h3></li>)}</ul></div></section>
    <section className="section contact-section"><div className="shell split"><SectionHeading title="Bring us your brief" /><div><div className="action-row"><Action href="/services/#enquiry">Start an enquiry</Action><Action href="/services/" secondary>All services</Action></div></div></div></section>
  </>;
}
