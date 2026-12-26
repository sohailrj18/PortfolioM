import { skillsData } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";
import Image from "next/image";

export default function Skills() {
  return (
    <section id="skills" className="section-space scroll-mt-28">
      <div className="section-heading"><div><p className="section-kicker">Tools I work with</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">Technical skills</h2></div></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {skillsData.map((skill) => {
          const skillImg = skillsImage(skill);
          return (
            <div key={skill} className="surface-card flex min-h-[104px] items-center gap-3 p-4">
              {skillImg && <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f2f5f1] p-2"><Image src={skillImg.src} alt="" width={32} height={32} className="h-8 w-8 object-contain" /></div>}
              <span className="text-sm font-semibold text-[#3d4841]">{skill}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
