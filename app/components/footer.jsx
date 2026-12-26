import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#e1e5df] bg-[#eff1ec]">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-3 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
        <p className="text-xs text-[#66716b]">© {new Date().getFullYear()} Mohammed Sohail. Built with care.</p>
        <Link href="https://www.linkedin.com/in/sohailrj18/" target="_blank" rel="noreferrer" className="text-xs font-semibold text-[#52796f] transition-colors hover:text-[#202522]">Connect on LinkedIn</Link>
      </div>
    </footer>
  );
}
