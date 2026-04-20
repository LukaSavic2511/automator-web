import Link from "next/link";
import { Settings } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-600">
              <Settings className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-white">Automator</span>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/download" className="hover:text-white transition-colors">Download</Link>
            <Link href="/trial" className="hover:text-white transition-colors">Free Trial</Link>
            <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
          </nav>

          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Automator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
