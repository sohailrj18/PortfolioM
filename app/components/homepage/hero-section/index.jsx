"use client";
// @flow strict
import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";

export default function HeroSection() {
  return (
    <section className="reveal-up grid min-h-[610px] grid-cols-1 items-center gap-12 py-16 lg:grid-cols-[1.15fr_.85fr] lg:py-24">
      <div className="order-2 lg:order-1">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7e2da] bg-[#edf2ed] px-3.5 py-2 text-xs font-semibold text-[#3f665c]">
          <span className="h-2 w-2 rounded-full bg-[#52796f]" />
          Available for frontend opportunities
        </div>
        <p className="section-kicker mb-4">Hello, I&apos;m</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-[-.045em] text-[#202522] sm:text-5xl lg:text-[3.7rem]">
          Mohammed Sohail<span className="text-[#52796f]">.</span>
        </h1>
        <h2 className="mt-5 text-xl font-semibold tracking-tight text-[#3f665c] sm:text-2xl">
          React &amp; Frontend Developer
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#66716b] sm:text-lg">
          I build responsive web experiences, interactive dashboards and practical applications with React, JavaScript and modern frontend tools.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#52796f] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#52796f]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#3f665c]">
            Contact me <RiContactsFill size={17} />
          </Link>
          <Link href={personalData.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#d6ddd6] bg-white px-6 py-3.5 text-sm font-semibold text-[#303a34] transition-all duration-300 hover:-translate-y-1 hover:border-[#52796f] hover:text-[#3f665c]">
            View resume <MdDownload size={18} />
          </Link>
        </div>
        <div className="mt-8 flex items-center gap-4 text-[#66716b]">
          <span className="mr-1 text-xs font-semibold uppercase tracking-[.15em]">Connect</span>
          <Link aria-label="GitHub" href={personalData.github} target="_blank" rel="noreferrer" className="rounded-full border border-[#e1e5df] bg-white p-2.5 transition-all duration-200 hover:-translate-y-1 hover:text-[#52796f]"><BsGithub size={19} /></Link>
          <Link aria-label="LinkedIn" href={personalData.linkedIn} target="_blank" rel="noreferrer" className="rounded-full border border-[#e1e5df] bg-white p-2.5 transition-all duration-200 hover:-translate-y-1 hover:text-[#52796f]"><BsLinkedin size={19} /></Link>
        </div>
      </div>

      <div className="order-1 mx-auto w-full max-w-[390px] lg:order-2">
        <div className="surface-card relative overflow-hidden p-5 sm:p-7">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#e8efea]" />
          <div className="relative">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[.16em] text-[#66716b]">Developer profile</span>
              <span className="rounded-full bg-[#edf2ed] px-3 py-1 text-[11px] font-semibold text-[#52796f]">01 / 01</span>
            </div>
            <div className="mx-auto flex h-44 w-44 items-center justify-center overflow-hidden rounded-[2rem] border-4 border-white bg-[#e9efea] shadow-lg shadow-[#202522]/10">
              <Image src={personalData.profile} alt="Mohammed Sohail" width={240} height={240} priority className="h-full w-full object-cover" />
            </div>
            <div className="mt-7 text-center">
              <h3 className="text-xl font-bold text-[#202522]">{personalData.name}</h3>
              <p className="mt-1 text-sm text-[#66716b]">React · JavaScript · TypeScript</p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#e8ebe6] pt-5 text-center">
              <div><p className="text-lg font-bold text-[#3f665c]">UI</p><p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-[#7b857f]">Interfaces</p></div>
              <div><p className="text-lg font-bold text-[#3f665c]">API</p><p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-[#7b857f]">Integration</p></div>
              <div><p className="text-lg font-bold text-[#3f665c]">DX</p><p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-[#7b857f]">Workflows</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
