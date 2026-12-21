"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectArt } from "./project-card";

export function WorkReel() {
  const [paused, setPaused] = useState(false);
  return <div className="work-reel" data-paused={paused}>
    <div className="reel-track" aria-hidden="true">
      {[0, 1].map(copy => <div className="reel-set" key={copy}>
        {projects.slice(0, 6).map(project => <div key={project.id} className="reel-poster">
          <ProjectArt project={project} />
          <span>{project.title}</span>
        </div>)}
      </div>)}
    </div>
    <div className="reel-index" aria-hidden="true">
      {[0, 1].map(copy => <div key={copy}>
        {projects.slice(6, 13).map(project => <span key={project.id}>{project.title}</span>)}
      </div>)}
    </div>
    <div className="reel-tools shell">
      <a href="/projects/">Explore our concepts ↗</a>
      <button aria-label={paused ? "Play gallery" : "Pause gallery"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  </div>;
}
