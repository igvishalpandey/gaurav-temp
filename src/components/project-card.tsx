import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

const artFiles: Record<string, string> = {
  sage: "studio", sand: "ceramics", lilac: "workspace", forest: "glass", slate: "equipment", rose: "hotel", ochre: "ceramics",
};

export function ProjectArt({ project }: { project: Project }) {
  return <div className={`project-art project-art-${project.art}`}>
    <Image src={`/images/${artFiles[project.art]}.webp`} fill sizes="(max-width: 650px) 90vw, (max-width: 1000px) 46vw, 390px" alt="" />
  </div>;
}

export function ProjectCard({ project, onOpen }: { project: Project; onOpen?: () => void }) {
  const details = <><ProjectArt project={project} /><div className="project-info"><div><p>{project.type} <span>·</span> Concept</p><h3>{project.title}</h3></div><span className="project-arrow"><ArrowUpRight aria-hidden size={19} /></span></div></>;
  return onOpen
    ? <button type="button" className="project-card" onClick={onOpen} aria-haspopup="dialog">{details}</button>
    : <a className="project-card" href={`/projects/?project=${project.id}#work`}>{details}</a>;
}
