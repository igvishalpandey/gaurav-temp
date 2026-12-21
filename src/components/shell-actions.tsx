import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function Action({ href, children, secondary = false, down = false }: { href: string; children: React.ReactNode; secondary?: boolean; down?: boolean }) {
  return <Link className={`action ${secondary ? "action-secondary" : ""}`} href={href}>{children}{down ? <ArrowDownRight size={17} aria-hidden /> : <ArrowUpRight size={17} aria-hidden />}</Link>;
}
