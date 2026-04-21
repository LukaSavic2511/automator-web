import Link from "next/link";
import { LogoMark } from "./LogoMark";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-ink-0/70 border-b border-white/5">
      <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-semibold tracking-tight text-white">Automator</span>
          <span className="ml-1.5 font-mono text-[10px] text-fog-600 border border-white/10 px-1.5 py-0.5 rounded">
            v1.4
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-[13.5px] text-fog-500">
          {[
            { label: "Proizvod", href: "/#karakteristike" },
            { label: "Kako radi", href: "/#kako-radi" },
            { label: "Dokumentacija", href: "/docs" },
            { label: "Preuzimanje", href: "/download" },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="px-3 py-1.5 rounded-md hover:text-white hover:bg-white/5 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/trial" className="hidden sm:inline-flex btn btn-ghost text-[13.5px] py-2 px-3">
            Pokrenite trial
          </Link>
          <Link href="/download" className="btn btn-primary text-[13.5px] py-2 px-3.5">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v12m0 0 4-4m-4 4-4-4M4 19h16" />
            </svg>
            Preuzmite
          </Link>
        </div>
      </div>
    </header>
  );
}
