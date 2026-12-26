import { skillsData } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";
import Image from "next/image";

export default function Skills() {
  return (
    <section id="skills" className="section-space scroll-mt-28">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Tools I work with</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">
            Technical skills
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {skillsData.core.map((skill) => {
          const skillImg = skillsImage(skill);
          return (
            <div key={skill} className="surface-card flex min-h-[104px] items-center gap-3 p-4">
              {skillImg ? (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f2f5f1] p-2">
                  <Image
                    src={skillImg.src}
                    alt={skill + " logo"}
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </div>
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf2ed] text-xs font-bold text-[#52796f]">
                  {skill.split(/[^a-zA-Z0-9]+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase()}
                </div>
              )}
              <span className="text-sm font-semibold text-[#3d4841]">{skill}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-7 border-t border-[#e1e5df] pt-5">
        <h3 className="text-sm font-bold text-[#303a34]">Additional tools &amp; competencies</h3>
        <p className="mt-3 text-sm leading-7 text-[#66716b]">
          {skillsData.additional.join("  ·  ")}
        </p>
      </div>
    </section>
  );
}
