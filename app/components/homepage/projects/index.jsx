import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";

export default function Projects() {
  return (
    <section id="projects" className="section-space scroll-mt-28">
      <div className="section-heading"><div><p className="section-kicker">Selected work</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">Featured projects</h2><p className="mt-2 max-w-xl text-sm leading-6 text-[#66716b]">A selection of projects that best demonstrate my frontend, application and API-integration skills.</p></div></div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projectsData.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <p className="mt-7 text-center text-sm text-[#66716b]">Want to explore more? <a href="https://github.com/sohailrj18?tab=repositories" target="_blank" rel="noreferrer" className="font-semibold text-[#52796f] underline-offset-4 hover:underline">Browse all public repositories on GitHub <span aria-hidden="true">↗</span></a></p>
    </section>
  );
}
