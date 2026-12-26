import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";

export default function Projects() {
  return (
    <section id="projects" className="section-space scroll-mt-28">
      <div className="section-heading"><div><p className="section-kicker">Selected work</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">Projects</h2></div></div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projectsData.slice(0, 6).map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
