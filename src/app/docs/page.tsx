import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dokumentacija — Brzi start",
  description: "Instalirajte Automator i konvertujte prve PDF-ove u XML za manje od 5 minuta.",
};

function Step({ n, icon, title, children }: {
  n: number;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <div className="h-10 w-10 rounded-xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center text-brand-400 shrink-0">
          {icon}
        </div>
      </div>
      <div className="flex-1 pb-2">
        <div className="eyebrow mb-2" style={{ color: "#4C7DFF" }}>Korak {n}</div>
        <h2 className="text-[20px] font-semibold text-white mb-3 tracking-tight">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function StepDivider() {
  return (
    <div className="flex gap-5 py-5">
      <div className="w-10 flex justify-center">
        <div className="w-px flex-1 bg-white/[0.07]" />
      </div>
      <div className="flex-1" />
    </div>
  );
}

export default function DocsPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="max-w-[760px] mx-auto px-6">

        {/* Header */}
        <div className="mb-12">
          <div className="eyebrow mb-4">Brzi start</div>
          <h1 className="display display-l text-white mb-4">Pokrenite Automator</h1>
          <p className="text-[17px] text-fog-500 leading-relaxed">
            Od preuzimanja do prvog konvertovanog XML-a — za manje od 5 minuta.
          </p>
        </div>

        {/* Prerequisites */}
        <div className="card px-5 py-4 mb-12 flex gap-3">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 shrink-0 mt-0.5">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
          </svg>
          <div>
            <p className="text-[13.5px] font-medium text-white mb-0.5">Pre nego što počnete</p>
            <p className="text-[13px] text-fog-500">
              Potreban vam je API token.{" "}
              <Link href="/trial" className="text-brand-400 hover:underline font-medium">
                Pokrenite besplatni trial
              </Link>{" "}
              — token stiže na email za par minuta.
            </p>
          </div>
        </div>

        {/* Steps */}
        <Step
          n={1}
          title="Instalirajte Automator"
          icon={
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v12m0 0 4-4m-4 4-4-4M4 19h16"/>
            </svg>
          }
        >
          <p className="text-fog-500 text-[14px] leading-relaxed mb-4">
            Preuzmite najnoviju instalaciju sa{" "}
            <Link href="/download" className="text-brand-400 hover:underline">stranice za preuzimanje</Link>.
            Pokrenite <span className="font-mono text-fog-300 text-[13px]">Automator-Setup-1.0.0.exe</span>.
          </p>
          <div className="card p-4 text-[13px]">
            <p className="text-fog-500 mb-2">Instalacija automatski:</p>
            <ul className="space-y-1.5">
              {[
                "Instalira Automator u C:\\Program Files\\Automator",
                "Instalira .NET 8 Desktop Runtime (ako nije prisutan)",
                "Dodaje Automator u Windows pokretanje (može se isključiti)",
                "Kreira prečicu na Desktopu",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-fog-300">
                  <span className="h-5 w-5 rounded-md bg-brand-500/15 text-brand-400 flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 12.5 10 18 20 7"/>
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Step>

        <StepDivider />

        <Step
          n={2}
          title="Unesite API token"
          icon={
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="14" r="4"/><path d="m11 12 9-9m-3 3 2 2m-5 0 2 2"/>
            </svg>
          }
        >
          <p className="text-fog-500 text-[14px] leading-relaxed mb-4">
            Prilikom prvog pokretanja, Automator će tražiti API token.
            Kopirajte ga iz welcome emaila i nalepite.
          </p>
          <div className="card overflow-hidden mb-4">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-fog-600">
                <rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m5 0h5"/>
              </svg>
              <span className="font-mono text-[11px] text-fog-600">Automator — Prvo pokretanje</span>
            </div>
            <div className="p-4">
              <p className="font-mono text-[10.5px] text-fog-600 uppercase tracking-widest mb-2">API Token</p>
              <div className="bg-ink-0 border border-white/8 rounded-lg px-3 py-2.5 font-mono text-[13px] text-brand-300 tracking-widest">
                xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
              </div>
              <p className="mt-2 text-[12px] text-fog-700 font-mono">
                Možete ga promeniti kasnije u Podešavanja → Licenca.
              </p>
            </div>
          </div>
          <div className="card px-4 py-3 flex gap-3">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand-400 shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
            </svg>
            <p className="text-[13px] text-fog-400">
              Automator validira token pri pokretanju. Potrebna je internet veza pri prvom pokretanju.
            </p>
          </div>
        </Step>

        <StepDivider />

        <Step
          n={3}
          title="Podesite fasciklu za praćenje"
          icon={
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.2a2 2 0 0 1 1.4.6l1.3 1.4H18.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-10Z"/>
            </svg>
          }
        >
          <p className="text-fog-500 text-[14px] leading-relaxed mb-4">
            Fascikla za praćenje je mesto gde bacate PDF fajlove. Automator je nadgleda i
            automatski konvertuje svaki novi PDF.
          </p>
          <ol className="space-y-3 mb-5">
            {[
              { label: "Otvorite podešavanja", desc: 'Kliknite ikonu zupčanika ili pritisnite Ctrl+,' },
              { label: "Idite na Watch Folders", desc: "Izaberite tab Watch Folders u Podešavanjima." },
              { label: "Dodajte fasciklu", desc: 'Kliknite "+ Dodaj fasciklu" i izaberite direktorijum (npr. C:\\Fakture\\Dolazno).' },
              { label: "Podesite izlaznu fasciklu", desc: "Izaberite gde da se čuvaju konvertovani XML fajlovi (npr. C:\\Fakture\\XML)." },
              { label: "Sačuvajte", desc: "Kliknite Sačuvaj. Automator odmah počinje da nadgleda." },
            ].map((step, i) => (
              <li key={step.label} className="flex gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-300 text-[12px] text-fog-300 font-semibold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <span className="text-[13.5px] font-medium text-white">{step.label}: </span>
                  <span className="text-[13.5px] text-fog-500">{step.desc}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className="card overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5 bg-white/[0.02]">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-fog-600">
                <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.2a2 2 0 0 1 1.4.6l1.3 1.4H18.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-10Z"/>
              </svg>
              <span className="font-mono text-[11px] text-fog-600">Primer strukture fascikli</span>
            </div>
            <pre className="text-[12.5px] text-fog-300 leading-relaxed p-4 font-mono">{`C:\\Fakture\\
  ├── Dolazno\\      ← Watch fascikla (bacite PDF ovde)
  │     Faktura-001.pdf
  │     IzvodBanka.pdf
  └── XML\\          ← Izlazna fascikla (XML se pojavljuje ovde)
        Faktura-001.xml
        IzvodBanka.xml`}</pre>
          </div>
        </Step>

        <StepDivider />

        <Step
          n={4}
          title="Testirajte prvu konverziju"
          icon={
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12.5 10 18 20 7"/>
            </svg>
          }
        >
          <p className="text-fog-500 text-[14px] leading-relaxed mb-4">
            Bacite bilo koji PDF račun ili bankovski izvod u Watch fasciklu.
            Za nekoliko sekundi, konvertovani XML će se pojaviti u izlaznoj fascikli.
          </p>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] p-5">
            <p className="text-[14px] font-semibold text-emerald-300 mb-1">Konverzija uspešna!</p>
            <p className="text-[13.5px] text-fog-400 leading-relaxed">
              XML fajl je spreman za uvoz u vaš računovodstveni sistem (Pantheon, Minimax ili
              bilo koji sistem koji prihvata MEF/UBL 2.1 XML). Pogledajte Automator dashboard za
              status i logove.
            </p>
          </div>
        </Step>

        {/* Troubleshooting */}
        <div className="mt-16 border-t border-white/5 pt-12">
          <h2 className="text-[18px] font-semibold text-white mb-6">Česti problemi</h2>
          <div className="space-y-3">
            {[
              {
                q: "Validacija tokena ne prolazi",
                a: "Proverite internet vezu. Uverite se da ste kopirali ceo token iz emaila — treba da ima 36 karaktera u UUID formatu.",
              },
              {
                q: "PDF se ne konvertuje",
                a: "Proverite da li je putanja Watch fascikle ispravna i da fascikla postoji. Proverite da li Automator radi (ikona u tray-u). Neki zaštićeni ili skenirani PDF-ovi mogu zahtevati OCR dodatak (uskoro).",
              },
              {
                q: "XML uvoz ne prolazi u mom ERP-u",
                a: "Proverite Podešavanja → Izlazni format. Uverite se da ste izabrali format koji odgovara vašem ERP-u (MEF za većinu sistema, UBL 2.1 za eFaktura portal).",
              },
              {
                q: "Automator ne startuje sa Windowsom",
                a: "Otvorite Podešavanja → Opšta i aktivirajte 'Pokreni sa Windowsom'. Možete ga i ručno dodati u Windows Startup fasciklu.",
              },
            ].map((item) => (
              <details key={item.q} className="group card overflow-hidden">
                <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-[14px] font-medium text-white select-none hover:bg-white/[0.02] transition-colors">
                  {item.q}
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-fog-600 transition-transform group-open:rotate-90">
                    <path d="m9 6 6 6-6 6"/>
                  </svg>
                </summary>
                <div className="px-5 pb-4 text-[13.5px] text-fog-500 leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-fog-600 text-[13.5px] mb-5">Niste još preuzeli Automator?</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/download" className="btn btn-primary">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v12m0 0 4-4m-4 4-4-4M4 19h16"/>
              </svg>
              Preuzmite Automator
            </Link>
            <Link href="/trial" className="btn btn-ghost">
              Dobijte trial token
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14m-6-6 6 6-6 6"/>
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
