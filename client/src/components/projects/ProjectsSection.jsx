import Head from "../common/Head.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../../data.js";

export default function ProjectsSection() {
  return (
    <section className="sec wrap">
      <Head kicker="Projects" title="Recent work" />
      <div className="grid three">{projects.map((p) => <ProjectCard key={p.title} {...p} />)}</div>
    </section>
  );
}
