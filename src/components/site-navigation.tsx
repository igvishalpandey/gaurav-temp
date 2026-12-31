"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/site";

import { HomeLead } from "./selectors";

export function SiteNavigation({ review }: { review: boolean }) {
  const [open, setOpen] = useState(false);
  const inquiry = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || pathname === href.slice(0, -1) || pathname.startsWith(href);
  const links = navigation.map(({ href, title }) => (
    <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setOpen(false)}>{title}</Link>
  ));
  return <>
    <nav className="desktop-nav" aria-label="Main">{links}</nav>
    <button className="action header-action" onClick={() => inquiry.current?.showModal()}>Request a consultation <ArrowUpRight size={16} aria-hidden /></button>
    <dialog onClose={() => { if (toggle.current?.offsetWidth) toggle.current.focus(); }} ref={inquiry} className="project-dialog inquiry" aria-labelledby="inquiry-title">
      <button className="dialog-close" aria-label="Close inquiry" onClick={() => inquiry.current?.close()}><X /></button>
      <h2 id="inquiry-title">Request a consultation</h2>
      <HomeLead review={review} />
    </dialog>
    <div className="mobile-navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
    }}>
      <button type="button" ref={toggle} className="menu-toggle" aria-controls="mobile-menu" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
      </button>
      <nav className="mobile-menu" id="mobile-menu" aria-label="Main" hidden={!open}>
        {links}<button className="action" onClick={() => { setOpen(false); inquiry.current?.showModal(); }}>Request a consultation <ArrowUpRight size={16} aria-hidden /></button>
      </nav>
    </div>
  </>;
}
