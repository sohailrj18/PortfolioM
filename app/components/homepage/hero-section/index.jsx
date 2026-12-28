"use client";
import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";

export default function HeroSection() {
  return (
    <section className="reveal-up flex items-center pt-12 pb-14 lg:pt-14 lg:pb-16">
      <div className="max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7e2da] bg-[#edf2ed] px-3.5 py-2 text-xs font-semibold text-[#3f665c]">
          <span className="h-2 w-2 rounded-full bg-[#52796f]" />
          Open to software developer opportunities
        </div>
        <p className="section-kicker mb-4">Hello, I&apos;m</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-[-.045em] text-[#202522] sm:text-5xl lg:text-[4.4rem]">
          {personalData.name}<span className="text-[#52796f]">.</span>
        </h1>
        <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#3f665c] sm:text-2xl">
          {personalData.designation}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-[#66716b] sm:text-lg">
          I build responsive full-stack web applications, interactive dashboards and practical product workflows using React, JavaScript, TypeScript and the MERN stack.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#52796f] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#52796f]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#3f665c]">
            Contact me <RiContactsFill size={17} />
          </Link>
          <Link href={personalData.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#d6ddd6] bg-white px-6 py-3.5 text-sm font-semibold text-[#303a34] transition-all duration-300 hover:-translate-y-1 hover:border-[#52796f] hover:text-[#3f665c]">
            View resume <MdDownload size={18} />
          </Link>
        </div>
        <div className="mt-6 flex items-center gap-4 text-[#66716b]">
          <span className="mr-1 text-xs font-semibold uppercase tracking-[.15em]">Connect</span>
          <Link aria-label="GitHub" href={personalData.github} target="_blank" rel="noreferrer" className="rounded-full border border-[#e1e5df] bg-white p-2.5 transition-all duration-200 hover:-translate-y-1 hover:text-[#52796f]"><BsGithub size={19} /></Link>
          <Link aria-label="LinkedIn" href={personalData.linkedIn} target="_blank" rel="noreferrer" className="rounded-full border border-[#e1e5df] bg-white p-2.5 transition-all duration-200 hover:-translate-y-1 hover:text-[#52796f]"><BsLinkedin size={19} /></Link>
        </div>
      </div>
    </section>
  );
}
