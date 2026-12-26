import Link from "next/link";
import { FiArrowUpRight, FiCode2 } from "react-icons/fi";

export default function ProjectCard({ project }) {
  const hasCode = Boolean(project.code);
  const hasDemo = Boolean(project.demo);

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden p-6 sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf2ed] text-[#52796f]"><FiCode2 size={21} /></span>
        <span className="rounded-full border border-[#e1e7e0] px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#718078]">{project.role || "Project"}</span>
      </div>
      <h3 className="text-xl font-bold tracking-tight text-[#202522] transition-colors duration-200 group-hover:text-[#3f665c]">{project.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-[#66716b]">{project.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {(project.tools || []).map((tool) => <span key={tool} className="rounded-md bg-[#f1f4ef] px-2.5 py-1.5 text-[11px] font-semibold text-[#53635a]">{tool}</span>)}
      </div>
      {(hasCode || hasDemo) && <div className="mt-6 flex gap-4 border-t border-[#edf0eb] pt-4">
        {hasCode && <Link href={project.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#52796f] transition-colors hover:text-[#202522]">Source code <FiArrowUpRight size={15} /></Link>}
        {hasDemo && <Link href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#52796f] transition-colors hover:text-[#202522]">Live preview <FiArrowUpRight size={15} /></Link>}
      </div>}
    </article>
  );
}
