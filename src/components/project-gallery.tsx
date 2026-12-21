"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { projectCategories, projects, type Project } from "@/data/projects";
import { Action } from "./shell-actions";
import { ProjectArt, ProjectCard } from "./project-card";

export function ProjectGallery({ selected }: { selected?: Project }) {
  const [category, setCategory] = useState<string>("All");
  const [project, setProject] = useState<Project | undefined>(selected);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const visible = category === "All" ? projects : projects.filter((item) => item.category === category);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return <div>
    <noscript>{selected && <article className="project-deep-link">
      <p className="eyebrow">{selected.category} · Concept</p><h2>{selected.title}</h2><p className="lead">{selected.summary}</p>
      <Action href={`/services/?project=${selected.id}#enquiry`}>Start a similar project</Action>
    </article>}</noscript>
    <div className="filter-row" aria-label="Project categories">
      {["All", ...projectCategories].map((label) => {
        const count = label === "All" ? projects.length : projects.filter((item) => item.category === label).length;
        return <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>{label} <span>{count}</span></button>;
      })}
    </div>
    <p className="result-count" aria-live="polite">Showing {visible.length} {visible.length === 1 ? "project" : "projects"}</p>
    <div className="project-grid">{visible.map((item) => <ProjectCard key={item.id} project={item} onOpen={() => {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setProject(item);
      dialog.current?.showModal();
    }} />)}</div>
    <dialog className="project-dialog" ref={dialog} aria-labelledby="project-title" onClose={() => opener.current?.focus()} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      {project && <article>
        <button type="button" className="dialog-close" aria-label="Close project" onClick={() => dialog.current?.close()}><X size={20} aria-hidden /></button>
        <ProjectArt project={project} />
        <div className="dialog-copy">
          <p className="eyebrow">{project.category} · Concept</p><h2 id="project-title">{project.title}</h2>
          <p className="lead">{project.summary}</p><p className="project-type">{project.type}</p>
          <Action href={`/services/?project=${project.id}#enquiry`}>Start a similar project</Action>
        </div>
      </article>}
    </dialog>
  </div>;
}
