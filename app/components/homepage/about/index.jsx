import { personalData } from "@/utils/data/personal-data";

export default function AboutSection() {
  return (
    <section id="about" className="section-space scroll-mt-28">
      <div className="section-heading"><div><p className="section-kicker">A little introduction</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">About me</h2></div></div>
      <div className="surface-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div>
          <p className="max-w-3xl text-base leading-8 text-[#66716b]">{personalData.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["React.js", "JavaScript", "TypeScript", "REST APIs", "Responsive UI"].map((item) => <span key={item} className="rounded-full border border-[#dfe6df] bg-[#f5f7f3] px-3 py-1.5 text-xs font-semibold text-[#52796f]">{item}</span>)}
          </div>
        </div>
        <div className="rounded-2xl bg-[#edf2ed] p-5 lg:min-w-[190px]">
          <p className="text-xs font-bold uppercase tracking-[.15em] text-[#718078]">Based in</p>
          <p className="mt-2 text-lg font-bold text-[#303a34]">Jaipur, India</p>
          <p className="mt-1 text-sm text-[#66716b]">Open to opportunities</p>
        </div>
      </div>
    </section>
  );
}
