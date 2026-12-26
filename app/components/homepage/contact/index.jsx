"use client";
import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { BiLogoLinkedin } from "react-icons/bi";
import { IoLogoGithub } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from "./contact-form";

export default function ContactSection() {
  return (
    <section id="contact" className="section-space scroll-mt-28 pb-20">
      <div className="section-heading"><div><p className="section-kicker">Have a project in mind?</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#202522] sm:text-3xl">Let&apos;s connect</h2></div></div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <ContactForm />
        <div className="surface-card p-6 sm:p-8">
          <h3 className="text-xl font-bold text-[#202522]">Get in touch</h3>
          <p className="mt-3 text-sm leading-7 text-[#66716b]">I&apos;m open to discussing frontend opportunities, collaborative projects and ideas for useful web applications.</p>
          <a href={`mailto:${personalData.email}`} className="mt-7 flex items-center gap-3 rounded-xl bg-[#f3f6f2] p-4 text-sm font-semibold text-[#3f665c] transition-colors hover:bg-[#e9f0e9]"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white"><MdAlternateEmail size={20} /></span><span className="break-all">{personalData.email}</span></a>
          <div className="mt-6 flex gap-3">
            <Link aria-label="GitHub" href={personalData.github} target="_blank" rel="noreferrer" className="rounded-xl border border-[#e1e5df] p-3 text-[#52796f] transition-all hover:-translate-y-1 hover:bg-[#edf2ed]"><IoLogoGithub size={22} /></Link>
            <Link aria-label="LinkedIn" href={personalData.linkedIn} target="_blank" rel="noreferrer" className="rounded-xl border border-[#e1e5df] p-3 text-[#52796f] transition-all hover:-translate-y-1 hover:bg-[#edf2ed]"><BiLogoLinkedin size={22} /></Link>
          </div>
          <p className="mt-7 border-t border-[#edf0eb] pt-5 text-xs text-[#7b857f]">Based in Jaipur, Rajasthan, India</p>
        </div>
      </div>
    </section>
  );
}
