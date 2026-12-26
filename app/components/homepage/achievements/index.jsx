import { achievements } from "@/utils/data/achievements";

export default function Achievements() {
  const achievementItems = achievements.filter((item) => item.category === "Achievement");
  const certificationItems = achievements.filter((item) => item.category === "Certification");

  const renderItems = (items) => (
    <ul className="mt-4 space-y-3 text-sm leading-6 text-[#66716b]">
      {items.map((item) => (
        <li key={item.id} className="flex gap-2">
          <span className="text-[#52796f]">•</span>
          <span>
            <span className="font-semibold text-[#202522]">{item.title}</span>
            {item.detail ? <span className="block">{item.detail}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section id="achievements" className="section-space scroll-mt-28">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Recognition & learning</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">
            Achievements &amp; Certifications
          </h2>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="surface-card p-5 sm:p-6">
          <h3 className="text-base font-bold text-[#202522]">Achievements</h3>
          {renderItems(achievementItems)}
        </article>
        <article className="surface-card p-5 sm:p-6">
          <h3 className="text-base font-bold text-[#202522]">Certifications</h3>
          {renderItems(certificationItems)}
        </article>
      </div>
    </section>
  );
}
