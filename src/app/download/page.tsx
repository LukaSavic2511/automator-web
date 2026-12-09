import type { Metadata } from "next";
import Link from "next/link";
import { INSTALLER_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Preuzimanje",
  description: "Preuzmite najnoviju verziju Automatora za Windows.",
};

const CURRENT_VERSION = "1.0.6";
const RELEASE_DATE = "9. decembar 2026.";

const requirements = [
  { label: "OS", value: "Windows 10 ili Windows 11 (64-bit)" },
  { label: "Runtime", value: ".NET 9 Desktop Runtime (uključen u instalaciju)" },
  { label: "Komponente", value: "Microsoft Edge WebView2 Runtime (za korisnički interfejs)" },
  { label: "RAM", value: "4 GB minimum, 8 GB preporučeno" },
  { label: "Disk", value: "200 MB slobodnog prostora" },
  { label: "Mreža", value: "Internet veza za validaciju tokena" },
];

const changelog = [
  {
    version: "1.0.6",
    date: "9. decembar 2026.",
    isLatest: true,
    changes: [
      "Fiskalni računi: iznosi i PDV se preuzimaju direktno sa specifikacije računa na SUF portalu",
      "Fiskalni računi: jedinica mere za svaku stavku",
      "Stabilnija veza sa SUF portalom — automatski ponovni pokušaj kad portal sporo odgovara",
      "XML: svaka stavka dobija PDV kategoriju svoje stope",
      "Ikonica u traci ostaje crvena posle greške, sve do sledeće uspešne obrade",
      "Jasnija poruka kad je mesečni limit potrošen, a posebna kad dokument ne staje u preostali limit",
      "Pouzdanije ponovno slanje kod privremenih grešaka servera",
    ],
  },
];

export default function DownloadPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="max-w-[860px] mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="eyebrow mb-4">v{CURRENT_VERSION} — {RELEASE_DATE}</div>
          <h1 className="display display-l text-white mb-4">Preuzmite Automator</h1>
          <p className="text-[17px] text-fog-500 max-w-xl mx-auto">
            Najnovije stabilno izdanje za Windows. Uključuje .NET 9 runtime — nema posebne instalacije.
          </p>
        </div>

        {/* Main download card */}
        <div className="card p-8 mb-6 text-center relative overflow-hidden">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-48 bg-brand-500/[0.12] blur-3xl rounded-full pointer-events-none" />
          <div className="relative">
            <div className="mx-auto mb-5 h-16 w-16 rounded-2xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center text-brand-400">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M2 17h20M8 21h8"/>
              </svg>
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight text-white mb-1">
              Automator Setup {CURRENT_VERSION}
            </h2>
            <p className="text-fog-500 text-[13.5px] mb-7">
              Windows instalacija · 63 MB · Uključuje .NET 9 runtime
            </p>
            <div className="flex flex-col items-center gap-3">
              <a href={INSTALLER_URL} className="btn btn-primary">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v12m0 0 4-4m-4 4-4-4M4 19h16"/>
                </svg>
                Preuzmite AutomatorSetup.msi
              </a>
              <a href="/Automator-Uputstvo.pdf" download className="btn btn-ghost">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>
                </svg>
                Preuzmite uputstvo (PDF)
              </a>
            </div>
            <p className="mt-4 text-[12px] text-fog-700">
              Preuzimanjem prihvatate Uslove korišćenja. SHA-256 kontrolni zbir dostupan ispod.
            </p>
          </div>
        </div>

        {/* Trial CTA */}
        <div className="card px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 mb-14">
          <div className="flex items-start gap-3">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 mt-0.5 shrink-0">
              <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
            </svg>
            <div>
              <p className="text-[14px] font-medium text-white">Trebate API token?</p>
              <p className="text-[13px] text-fog-500">Pokrenite besplatni trial i dobijte token pre instalacije.</p>
            </div>
          </div>
          <Link href="/trial" className="btn btn-ghost text-[13.5px] py-2 px-4 shrink-0">
            Dobijte trial token
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14m-6-6 6 6-6 6"/>
            </svg>
          </Link>
        </div>

        {/* System requirements */}
        <section className="mb-14">
          <h2 className="text-[18px] font-semibold text-white mb-5 flex items-center gap-2">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand-400">
              <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M2 17h20M8 21h8"/>
            </svg>
            Sistemski zahtevi
          </h2>
          <div className="card overflow-hidden">
            {requirements.map((req, i) => (
              <div
                key={req.label}
                className={`flex items-center justify-between px-5 py-3.5 text-[13.5px] ${i < requirements.length - 1 ? "border-b border-white/5" : ""}`}
              >
                <span className="text-fog-500 w-24 shrink-0">{req.label}</span>
                <span className="text-fog-300 text-right">{req.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Changelog */}
        <section>
          <h2 className="text-[18px] font-semibold text-white mb-5 flex items-center gap-2" id="changelog">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand-400">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
            Beleške o izdanju
          </h2>
          <div className="space-y-5">
            {changelog.map((rel) => (
              <div key={rel.version} className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[17px] font-semibold text-white">v{rel.version}</span>
                  {rel.isLatest && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/20 uppercase tracking-widest">
                      najnovije
                    </span>
                  )}
                  <span className="text-[13px] text-fog-600 ml-auto">{rel.date}</span>
                </div>
                <ul className="space-y-2">
                  {rel.changes.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-[13.5px] text-fog-300">
                      <span className="h-5 w-5 rounded-md bg-brand-500/15 text-brand-400 flex items-center justify-center shrink-0 mt-0.5">
                        <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 12.5 10 18 20 7"/>
                        </svg>
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
