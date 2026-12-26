export default function Achievements() {
  const achievements = [
    "HackerRank – 4-star Java Problem Solving",
    "Open-source contribution to a healthcare platform",
  ];

  const certifications = [
    "Data Structures & Algorithms – GeeksforGeeks (June 2022)",
    "Core and Advanced Java – Board Infinity (December 2023)",
  ];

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
          <ul className="mt-4 space-y-3 text-sm leading-6 text-[#66716b]">
            {achievements.map((item) => <li key={item} className="flex gap-2"><span className="text-[#52796f]">•</span><span>{item}</span></li>)}
          </ul>
        </article>
        <article className="surface-card p-5 sm:p-6">
          <h3 className="text-base font-bold text-[#202522]">Certifications</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-[#66716b]">
            {certifications.map((item) => <li key={item} className="flex gap-2"><span className="text-[#52796f]">•</span><span>{item}</span></li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}
