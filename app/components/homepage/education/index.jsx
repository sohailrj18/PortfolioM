import { educations } from "@/utils/data/educations";
import { FiBookOpen } from "react-icons/fi";

export default function Education() {
  return (
    <section id="education" className="section-space scroll-mt-28">
      <div className="section-heading"><div><p className="section-kicker">Academic background</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">Education</h2></div></div>
      <div className="grid gap-4 md:grid-cols-2">
        {educations.map((item) => (
          <article key={item.id} className="surface-card flex gap-4 p-5 sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf2ed] text-[#52796f]"><FiBookOpen size={22} /></div>
            <div><p className="text-xs font-bold uppercase tracking-[.12em] text-[#52796f]">{item.duration}</p><h3 className="mt-2 text-base font-bold text-[#202522]">{item.title}</h3><p className="mt-1 text-sm leading-6 text-[#66716b]">{item.institution}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
