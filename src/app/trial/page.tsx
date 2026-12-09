import type { Metadata } from "next";
import { TrialForm } from "./TrialForm";

export const metadata: Metadata = {
  title: "Pokrenite trial",
  description: "Besplatni trial Automatora. Bez kreditne kartice. Javljamo se sa pristupnim podacima ubrzo.",
};

const benefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m13 3-8 11h6l-1 7 8-11h-6l1-7Z"/>
      </svg>
    ),
    title: "Pun pristup",
    desc: "Sve funkcije aktivne tokom triala.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: "Bez obaveza",
    desc: "Nema automatske naplate.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 4.5 6v6c0 5 3.5 8 7.5 9 4-1 7.5-4 7.5-9V6L12 3Z"/>
        <path d="m9.5 12.2 1.8 1.8 3.2-3.6"/>
      </svg>
    ),
    title: "Bez kartice",
    desc: "Unesite podatke plaćanja samo ako nadogradite.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>
      </svg>
    ),
    title: "Brz pristup",
    desc: "Javljamo se sa tokenom u najkraćem roku.",
  },
];

export default function TrialPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="max-w-[1060px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: copy */}
          <div>
            <div className="eyebrow mb-4">Besplatni trial</div>
            <h1 className="display display-l text-white mb-6 leading-tight">
              Probajte Automator
              <br />besplatno
            </h1>
            <p className="text-[16px] text-fog-500 mb-10 leading-relaxed">
              Prijavite se za trial — javićemo vam se sa API tokenom u najkraćem roku.
              Instalirajte Automator, unesite token i za par minuta konvertujete prve PDF-ove u XML.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b) => (
                <div key={b.title} className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-brand-500/15 border border-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-white">{b.title}</p>
                    <p className="text-[12.5px] text-fog-500">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 card p-5">
              <p className="text-[14px] font-medium text-white mb-1">Nakon trialа</p>
              <p className="text-[13.5px] text-fog-500 leading-relaxed">
                Trial ističe bez ikakve naplate. Prešite na plaćeni plan da biste zadržali
                aktivni token i nastavili sa konverzijama.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="card p-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-brand-500/[0.08] blur-3xl pointer-events-none" />
            <div className="relative">
              <h2 className="text-[19px] font-semibold text-white mb-1">Prijavite se za trial</h2>
              <p className="text-[13.5px] text-fog-500 mb-6">
                Pošaljite nam kratak mejl. Javićemo vam se sa pristupom.
              </p>
              <TrialForm />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
