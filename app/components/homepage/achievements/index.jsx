import { achievements, certifications } from "@/utils/data/achievements";
import { FiAward, FiBookOpen } from "react-icons/fi";

export default function Achievements() {
  return (
    <section id="achievements" className="section-space scroll-mt-28">
      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <div className="section-heading"><div><p className="section-kicker">Recognition</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">Achievements</h2></div></div>
          <div className="grid gap-3">
            {achievements.map((item) => (
              <article key={item} className="surface-card flex items-start gap-3 p-5">
                <span className="rounded-xl bg-[#edf2ed] p-2 text-[#52796f]"><FiAward size={20} /></span>
                <p className="text-sm leading-6 text-[#46534b]">{item}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <div className="section-heading"><div><p className="section-kicker">Professional learning</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">Certifications</h2></div></div>
          <div className="grid gap-3">
            {certifications.map((item) => (
              <article key={item.name} className="surface-card flex items-start gap-3 p-5">
                <span className="rounded-xl bg-[#edf2ed] p-2 text-[#52796f]"><FiBookOpen size={20} /></span>
                <div>
                  <h3 className="text-sm font-bold text-[#303a34]">{item.name}</h3>
                  <p className="mt-1 text-sm text-[#66716b]">{item.issuer} · {item.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
