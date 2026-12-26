import Link from "next/link";

const links = [
  ["About", "/#about"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
  ["Education", "/#education"],
  ["Achievements", "/#achievements"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-[100] -mx-5 border-b border-[#e1e5df]/90 bg-[#f7f7f4]/90 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
      <nav className="flex min-h-[76px] items-center justify-between gap-5" aria-label="Main navigation">
        <Link href="/" className="shrink-0 text-lg font-bold tracking-tight text-[#202522] transition-colors hover:text-[#52796f]">
          MS<span className="text-[#52796f]">.</span>
        </Link>
        <div className="flex items-center gap-1 overflow-x-auto">
          {links.map(([label, href]) => (
            <Link key={label} href={href} className="whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold text-[#66716b] transition-all duration-200 hover:bg-[#e9efea] hover:text-[#3f665c] sm:px-3.5 sm:text-sm">
              {label}
            </Link>
          ))}
          <Link href="/#contact" className="ml-1 whitespace-nowrap rounded-full bg-[#52796f] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3f665c] sm:text-sm">
            Let&apos;s talk
          </Link>
        </div>
      </nav>
    </header>
  );
}
