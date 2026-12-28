import { experiences } from "@/utils/data/experience";
import { BsPersonWorkspace } from "react-icons/bs";

export default function Experience() {
  return (
    <section id="experience" className="section-space scroll-mt-28">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Where I have worked</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">
            Experience
          </h2>
        </div>
      </div>
      <div className="grid gap-4">
        {experiences.map((item) => (
          <article
            key={item.id}
            className="surface-card flex gap-4 p-5 sm:gap-6 sm:p-7"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf2ed] text-[#52796f]">
              <BsPersonWorkspace size={23} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[.12em] text-[#52796f]">
                {item.duration}
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#202522]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#66716b]">{item.company}</p>
              {item.responsibilities?.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#59645e]">
                  {item.responsibilities.map((responsibility, index) => (
                    <li key={index}>{responsibility}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
